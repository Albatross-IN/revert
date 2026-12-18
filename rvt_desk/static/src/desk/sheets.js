/* Dialogs (desk) / bottom sheets (phone), and the onboarding wizard. */
const SHEETS={};
const cancelB=()=>Bt('Cancel','close',null,'ghost');

SHEETS.cell=(dev,s)=>{const p=pOf(s.pid),l=p.lines.find(x=>x.id===s.lid),f=dev.f,pl=planOf(p,l.t);
 const dws=DB.drawings.filter(d=>d.pid===p.id&&d.st!=='released').sort((a,b)=>(b.t===l.t)-(a.t===l.t)).map(d=>[d.id,sheetNo(d)+' '+d.title+' · '+DS[d.st][0]]);
 const ci=[...DB.drawings.filter(d=>d.pid===p.id&&d.st==='released'&&cur(d).client&&cur(d).client.dec==='pending').map(d=>[d.id,'Approve '+d.title]),...DB.points.filter(x=>x.pid===p.id&&x.kind==='client'&&x.st==='open').map(x=>[x.id,x.text])];
 const pts=DB.points.filter(x=>x.pid===p.id&&x.st==='open'&&x.e===l.e&&x.t===l.t);
 let cause='';const phs=PH[l.t]||[];
 if(phs.length){const cur=phs.findIndex(x=>String(x.id)===String(f.c_ph)),st=f.c_st,why=st==='wait'&&f.c_cause?' · '+({drawing:'a drawing',client:'the client',trade:'another trade',material:'material',other:'other'}[f.c_cause]||''):'';
  cause+=`<div class="lbl mt">Stages of the work · tap the one it is at</div><div class="stg-list">${phs.map((x,i)=>{
   const s=st==='done'?'done':st==='ns'||cur<0?'todo':i<cur?'done':i===cur?(st==='wait'?'wait':'work'):'todo';
   const word={done:'done',work:'started · working now',wait:'waiting'+why,todo:'not started'}[s];
   return `<button type="button" class="stg ${s} ${i===cur&&st!=='done'&&st!=='ns'?'cur':''}" data-a="stagepick" data-v="${x.id}" aria-pressed="${i===cur}"><span class="stg-i">${s==='done'?ic('check'):i+1}</span><span class="stg-n">${esc(x.n)}</span><span class="stg-s">${word}</span></button>`}).join('')}</div>
  <p class="mu f12 stg-help">${st==='done'?'Done: every stage is finished.':cur<0||st==='ns'?'Tap a stage to start it. The stages before it count as done.':st==='wait'?`Waiting at <b>${esc(phs[cur].n)}</b>${cur?'; '+esc(phs.slice(0,cur).map(x=>x.n).join(', '))+' done':''}. Say below what it waits for.`:`Working on <b>${esc(phs[cur].n)}</b>${cur?'; '+esc(phs.slice(0,cur).map(x=>x.n).join(', '))+' done':''}. If it cannot go on (material missing), tap Waiting.`}</p>`}
 if(f.c_st==='wait'){cause+=fld('Waiting for what? One tap, so the picture can say who must act',chips(dev,'c_cause',[['drawing','A drawing','dwg'],['client','The client','user'],['trade','Another trade','users'],['material','Material','layers'],['other','Other','more']]));
  if(f.c_cause==='drawing')cause+=fld('Which drawing',fsel(dev,'c_ref',dws,'Choose the drawing'),dws.length?'':'Every drawing of this project is released.');
  if(f.c_cause==='client')cause+=fld('Which client item',fsel(dev,'c_ref',ci,'Choose, or raise a new one below'))+fld('Or raise a new item for the client',fin(dev,'c_new','e.g. Choose the wardrobe laminate'));
  if(f.c_cause==='trade')cause+=fld('Which trade',fsel(dev,'c_ref',p.plan.filter(x=>x.t!==l.t).map(x=>[x.t,TX[x.t].n+(x.ag?' · '+agN(x.ag):' · undecided')]),'Choose the trade'));
  if(f.c_cause==='material'||f.c_cause==='other')cause+=fld('Note',fin(dev,'c_note',f.c_cause==='material'?'Which material, from whom':'What is it waiting for'))}
 return {title:entN(p,l.e)+' · '+TX[l.t].n,sub:p.name,body:`<div class="stseg">${['ns','work','wait','done'].map(k=>`<button type="button" class="c-btn ${k}" data-a="set" data-v="c_st=${k}" aria-pressed="${f.c_st===k}">${LI[k]?ic(LI[k]):'<i class="ring"></i>'}<span>${LS[k][0]}</span></button>`).join('')}</div>${cause}
  ${fld('Agency on this line',fsel(dev,'c_ag',DB.agencies.filter(a=>!a.arch&&a.tr.includes(l.t)||a.id===f.c_ag||a.id===pl.ag).map(a=>[a.id,agLbl(a)+(a.tr.includes(l.t)?'':' (other trade)')]),pl.ag?'As the project: '+agN(pl.ag):'Undecided for the project'),'Change it only when this room has a different agency, e.g. a second carpenter for the kitchen.')}
  ${pts.length?`<div class="lbl mt">Open points on this cell</div><div class="rows">${pts.map(x=>ptRow(x,dev)).join('')}</div>`:''}`,foot:cancelB()+Bt('Save','savecell',s.pid+'|'+s.lid,'gold','check')}};

SHEETS.room=(dev,s)=>{const p=pOf(s.pid),e=p.ents.find(x=>x.id===s.eid),ls=p.lines.filter(l=>l.e===e.id),pts=DB.points.filter(x=>x.pid===p.id&&x.st==='open'&&x.e===e.id),done=ls.filter(l=>l.st==='done').length;
 return {title:e.n,sub:p.name+' · '+done+' of '+ls.length+' trades done',body:`${ticks(done,ls.length,'ok',ls.filter(l=>l.st==='work').length)}<div class="lbl mt">Trades in this room · tap one to change it</div><div class="rows">${ls.map(l=>{const und=!lineAg(p,l);return `<button type="button" class="rw lk" data-a="cell" data-v="${p.id}|${l.id}"><span class="c ${l.st==='ns'&&und?'und':l.st} sm">${l.st==='ns'&&und?ic('alert'):LI[l.st]?ic(LI[l.st]):'<i class="ring"></i>'}</span><div class="m"><div class="t1">${esc(TX[l.t].n)}</div><div class="t2 ${und?'c-bad':''}">${und?'agency undecided':esc(agN(lineAg(p,l)))}${stageTxt(l)?' · <b>'+esc(stageTxt(l))+'</b>':''}${l.st==='wait'?' · <span class="c-wait">waiting for '+esc(waitText(p,l))+'</span>':''}</div></div><div class="r">${pill(LS[l.st][0],LS[l.st][1])}</div></button>`}).join('')}</div>
  ${pts.length?`<div class="lbl mt">Open points here</div><div class="rows">${pts.map(x=>ptRow(x,dev)).join('')}</div>`:''}`,foot:Bt('Raise a point here','raisehere',p.id+'|'+e.id,'','plus')+Bt('Done','close',null,'gold')}};
SHEETS.quick=(dev,s)=>{const ps=myProjects(),f=dev.f,p=pOf(f.q_pid);return {title:'What do you want to do?',sub:'Pick the site, then the act',body:`<div class="chips">${ps.map(x=>`<button type="button" class="chip" data-a="set" data-v="q_pid=${x.id}" aria-pressed="${String(f.q_pid)===String(x.id)}">${esc(x.name)}</button>`).join('')}</div>
  <div class="qgrid"><button type="button" class="qtile" data-a="qgo" data-v="mom"><span class="mi brz">${ic('mom')}</span><div>Start MOM<small>visit ${p?p.visitNo+1:''} · points with photos</small></div></button><button type="button" class="qtile" data-a="qgo" data-v="raise"><span class="mi">${ic('plus')}</span><div>Raise a point<small>from the office, no visit</small></div></button>
  <button type="button" class="qtile" data-a="qgo" data-v="bill" ${p&&p.onb?'':'disabled'}><span class="mi">${ic('bill')}</span><div>Ask for a bill<small>the agency uploads against it</small></div></button><button type="button" class="qtile" data-a="qgo" data-v="new"><span class="mi">${ic('folder')}</span><div>New project<small>onboard in six steps</small></div></button></div>`}};
SHEETS.assign=(dev,s)=>{const p=pOf(s.pid),f=dev.f,a=agOf(f.a_ag),ls=p.lines.filter(l=>l.t===s.t).length,was=(planOf(p,s.t)||{}).ag,tn=TX[s.t].n.toLowerCase();
 /* only the agencies that do this trade; one chosen earlier from another trade stays in the list so it is not lost */
 const list=DB.agencies.filter(x=>!x.arch&&x.tr.includes(s.t)||x.id===was||x.id===f.a_ag).sort((x,y)=>x.n.localeCompare(y.n));
 return {title:'Decide the '+tn+' agency',sub:p.name+' · applies to '+plural(ls,'work line'),body:(list.length?fld('Agency',fsel(dev,'a_ag',list.map(x=>[x.id,agLbl(x)+(x.tr.includes(s.t)?'':' · other trade')]),'Undecided'),'Only the agencies that do '+tn+' are listed.')
   :`<div class="note wait">${ic('users')}<span>No agency does ${esc(tn)} yet. Add one here; all agencies are kept in Setup › Agencies on the desk.</span></div>`)
  +`<div class="chips"><button type="button" class="chip" data-a="newagency" data-v="${s.pid}|${s.t}">${ic('plus')}New ${esc(tn)} agency</button></div>`
  +(a?`<div class="note ok">${ic('wa')}<span>MOM points and drawings for this trade go to <b>${esc(a.people.map(x=>x.n).join(', '))}</b> on WhatsApp, in ${({gu:'Gujarati',hi:'Hindi',en:'English'})[a.lang]}.</span></div>`
   :fld('Decide by',dueChips(dev,'a_by',[[3,fd(3)],[7,fd(7)],[14,fd(14)]]),'Past this date the project shows a blocker to the coordinators and the owner.')),foot:cancelB()+Bt('Save','saveassign',s.pid+'|'+s.t,'gold','check')}};

SHEETS.sendappr=(dev,s)=>{const d=dOf(s.id),f=dev.f,r=cur(d);return {title:(DB.set.approval?'Send for approval · ':'Release · ')+sheetNo(d),sub:d.title+' · revision '+r.n,body:
  `<button type="button" class="drop ${f.sa_file?'on':''}" data-a="tog" data-v="sa_file">${ic(f.sa_file?'file':'plus')}<span>${f.sa_file?`<b>${sheetNo(d)}_rev${r.n}.pdf</b> · 1.4 MB · tap to remove`:'Choose the PDF'}</span></button>`
  +fld('Note for the principal (optional)',fin(dev,'sa_note','What changed, what to check'))+(r.note&&d.revs.length>1?`<div class="note bad">${ic('edit')}${esc(r.note)}</div>`:'')
  +`<div class="note">${ic('info')}${DB.set.approval?'It goes to '+esc(stf(pOf(d.pid).principal).n)+'’s “To approve” list. Nothing reaches an agency or the client before approval.':'“Release needs approval” is off in Setup, so you choose the receivers next.'}</div>`,
  foot:cancelB()+Bt(DB.set.approval?'Send for approval':'Choose receivers','dosend',d.id,'gold','send')}};

SHEETS.approve=(dev,s)=>{const d=dOf(s.id),p=pOf(d.pid),r=cur(d),w=p.lines.filter(l=>l.st==='wait'&&l.cause==='drawing'&&l.ref===d.id);
 return {title:'Approve · '+sheetNo(d)+' '+d.title,sub:p.name+' · revision '+r.n+' · sent by '+stf(r.sentBy).n,wide:true,body:dwgPaper(d)+(r.note?`<div class="note">${ic('info')}${esc(r.note)}</div>`:'')
  +(w.length?`<div class="note wait">${ic('pause')}${plural(w.length,'work line')} waiting for this drawing.</div>`:'')+fld('If it must go back, say why',fin(dev,'ap_note','e.g. Loft depth to match the beam')),
  foot:Bt('Send back','sendback',d.id,'bad ghost')+Bt('Approve','doapprove',d.id,'','check')+Bt('Approve and release','doapprove',d.id+'|rel','gold','send')}};

SHEETS.release=(dev,s)=>{const d=dOf(s.id),p=pOf(d.pid),f=dev.f,own=d.t&&planOf(p,d.t)&&planOf(p,d.t).ag;
 const rows=[...new Set(p.plan.filter(x=>x.ag).map(x=>x.ag))].sort((a,b)=>(b===own)-(a===own)).map(a=>[a,agN(a),p.plan.filter(x=>x.ag===a).map(x=>TX[x.t].n).join(', ')+' · '+agOf(a).people.map(x=>x.n).join(', '),a===own?'this drawing’s trade':'']);
 if(d.forClient&&p.client.n)rows.push(['client',p.client.n,'Client'+(d.needsApproval?' · will be asked to approve':''),'marked for the client']);
 const n=rows.filter(r=>f['rc_'+r[0]]).length;
 return {title:'Release · '+sheetNo(d)+' '+d.title,sub:p.name+' · revision '+cur(d).n,body:`<div class="lbl">Receivers</div><div class="rows">${rows.map(r=>`<button type="button" class="rw lk ck" data-a="tog" data-v="rc_${r[0]}" aria-pressed="${!!f['rc_'+r[0]]}"><i class="box">${ic('check')}</i><div class="m"><div class="t1">${esc(r[1])}${r[3]?pill(r[3],'gold'):''}</div><div class="t2">${esc(r[2])}</div></div></button>`).join('')}</div>
  ${!d.forClient?`<div class="note">${ic('lock')}Not marked for the client, so the client does not receive it.</div>`:''}<div class="note ok">${ic('wa')}Each receiver gets a WhatsApp message with a secure link and a notification in the app. The first opening is recorded.</div>`,
  foot:cancelB()+`<button type="button" class="btn gold" data-a="dorelease" data-v="${d.id}" ${n?'':'disabled'}>${ic('send')}<span>Release to ${n}</span></button>`}};

SHEETS.logq=(dev,s)=>{const d=dOf(s.id),p=pOf(d.pid);return {title:'Log a question from a call',sub:sheetNo(d)+' '+d.title,body:fld('Asked by',fsel(dev,'lq_by',[...[...new Set(p.plan.filter(x=>x.ag).map(x=>x.ag))].map(a=>[a,agN(a)]),...(p.client.n?[['client',p.client.n+' (client)']]:[])],'Choose'))+fld('Question',fin(dev,'lq_text','What did they ask')),foot:cancelB()+Bt('Save','dologq',d.id,'gold','check')}};

SHEETS.point=(dev,s)=>{const p=pOf(s.pid),f=dev.f;return {title:'Raise a point',sub:p.name+' · from the office, without a visit',body:`<div class="pickrow">${pickBtn(dev,'for','rp_for',p.id,forLabel(p,f.rp_for),'user')}${pickBtn(dev,'area','rp_area',p.id,areaLabel(p,f.rp_area),'pin')}</div>`
  +fld('What is needed',fin(dev,'rp_text','e.g. Choose the kitchen platform stone'))+fld('By',dueChips(dev,'rp_due',[[0,'Today'],[1,'Tomorrow'],[2,dueW(2)],[5,dueW(5)],[7,fd(7)]]))
  +fld('Photo of the issue',photoTile(dev,'rp_photo','Photo or video','Photo added'),'It is shown beside the photo of the finished work, as before and after.')+(f.rp_for==='client'&&DB.set.clientConfirm?`<div class="note wait">${ic('eye')}Client points wait for the office to confirm before the client sees them (a setting).</div>`:''),foot:cancelB()+Bt('Add point','doraise',p.id,'gold','plus')}};
SHEETS.vendor=(dev,s)=>({title:'Point for a vendor',sub:'A supplier or anyone outside the project’s agencies',body:fld('Name',fin(dev,'vn','e.g. Asian Tiles')),foot:cancelB()+Bt('Use','dovendor',null,'gold')});
SHEETS.closept=(dev,s)=>{const x=ptOf(s.id),p=pOf(x.pid);return {title:'Close point '+x.n,sub:partyName(p,x)+' · '+x.text,body:fld('Closing note',fin(dev,'cp_note','e.g. Done, checked on site'))+fld('Photo of the finished work',photoTile(dev,'cp_photo','Photo or video','Photo added'))+(x.photo?`<div class="note">${ic('cam')}<span>This point has a photo from when it was raised. A photo added now is shown beside it as before and after.</span></div>`:''),foot:cancelB()+Bt('Close point','doclose',x.id,'gold','check')}};
/* One point, whole: what was asked, of whom, where; the photo taken then and the photo taken when it was done.
   A point the agency marked done is checked here: the two photos side by side, then "Issue solved" or "Change needed". */
SHEETS.ptview=(dev,s)=>{const x=ptOf(s.id);if(!x)return {title:'Point',body:empty('This point is not there any more.','info'),foot:Bt('Close','close',null,'ghost')};
 const p=pOf(x.pid),v=x.vid?visOf(x.vid):null,open=x.st==='open',chk=open&&x.rev==='check',chg=open&&x.rev==='change',ag=x.kind==='agency'&&agOf(x.party),by=x.by?stf(x.by).n:'',who=x.closedBy==='client'?p.client.n:x.closedBy?stf(x.closedBy).n:'';
 return {title:'Point '+x.n,sub:p.name+' · '+(x.e?entN(p,x.e):'whole site'),wide:!!(x.photo&&x.cphoto),
  body:`<p class="ptx">${esc(x.text)}</p><div class="chips ro">${chk?pill('marked done · to check','gold','cam'):chg?pill('change asked','bad','refresh'):open?pill('open','work'):pill('closed','ok','check')}${open&&x.due!=null?`<span class="pill ${x.due<0?'bad':x.due<=1?'wait':'plain'}">${ic('clock')}by ${esc(dueW(x.due))}</span>`:''}${x.kind==='client'&&!x.confirmed?pill('not confirmed yet','wait','eye'):''}${x.pending?pill('waiting to go','wait','off'):''}</div>
   ${chk?`<div class="note gold chkq">${ic('eye')}<span><b>${esc(x.doneBy||partyName(p,x))} marked this done${x.doneOn!=null?(x.doneOn===0?' today':' on '+fd(x.doneOn)):''}.</b> ${x.photo&&x.cphoto?'Look at the two photos, before and after':'Look at the photo of the finished work'}: is it really solved?</span></div>`:''}
   ${chg?`<div class="note bad">${ic('refresh')}<span><b>Change asked${x.chgBy?' by '+esc(stf(x.chgBy).n):''}${x.chgOn!=null?' · '+(x.chgOn===0?'today':fd(x.chgOn)):''}:</b> ${esc(x.chg)}${x.chgN>1?' · sent back '+x.chgN+' times':''}. It is with ${esc(partyName(p,x))} again.</span></div>`:''}
   ${ptBA(x,'en')}<div class="kv"><div><span>For</span><b>${esc(partyName(p,x))}${x.t&&TX[x.t]?' · '+esc(TX[x.t].n):''}</b></div><div><span>Raised</span><b>${by?esc(by)+' · ':''}${x.on!=null?fd(x.on)+' · ':''}${v?'visit '+v.no:x.legacy?'earlier MOM':'from the office'}</b></div>
   ${x.doneBy&&(x.cphoto||!open)?`<div><span>${chg?'Marked done before':'Marked done'}</span><b>${esc(x.doneBy)}${x.doneOn!=null?' · '+fd(x.doneOn):''}</b></div>`:''}${(chk||chg||!open)&&x.note?`<div><span>Note</span><b>${esc(x.note)}</b></div>`:''}
   ${open?'':`<div><span>${x.doneBy?'Confirmed':'Closed'}</span><b>${who?esc(who)+' · ':''}${x.closedOn!=null?fd(x.closedOn):''}</b></div>`}</div>${ag?ptChat(x,dev,'en'):''}`,
  foot:chk?Bt('Back','close',null,'ghost')+Bt('Change needed','ptchange',x.id,'bad','refresh')+Bt('Issue solved','solvept',x.id,'gold','check')
   :open?Bt('Back','close',null,'ghost')+(ag?Bt('Remind','remind',x.party+'|'+p.id+'|Point '+x.n+': '+x.text+(chg?' · change asked: '+x.chg:''),'wa','wa'):'')+(x.kind==='client'&&!x.confirmed?Bt('Confirm','confirmpt',x.id,'gold'):Bt('Mark done','closept',x.id,'gold','check'))
   :Bt('Back','close',null,'ghost')+(x.doneBy&&ag?Bt('Change needed','ptchange',x.id,'','refresh'):Bt('Open again','reopenpt',x.id,'','refresh'))}};
/* not right yet: what has to change goes back to the agency, which does it and marks the point done again */
SHEETS.ptchange=(dev,s)=>{const x=ptOf(s.id);if(!x)return {title:'Point',body:empty('This point is not there any more.','info'),foot:Bt('Close','close',null,'ghost')};const p=pOf(x.pid);
 return {title:'Change needed · point '+x.n,sub:partyName(p,x)+' · '+x.text,body:fld('What has to change',fin(dev,'pc_note','e.g. The gap is still there at the top'),partyName(p,x)+' gets this on WhatsApp and in the app, does it, and marks the point done again with a new photo.'),
  foot:Bt('Back','close',null,'ghost')+Bt('Send back','dochange',x.id,'gold','send')}};
/* A calendar: tap a day, or type it as day month year. It serves the date a point is due by (mode f: a date of the form)
   and the day the visits are looked up by (mode ui: it then marks the days with a visit, and the days points fall due). */
const calMonth=o=>{const a=dt(o),t=dt(0);return (a.getUTCFullYear()-t.getUTCFullYear())*12+a.getUTCMonth()-t.getUTCMonth()};
const calVal=(dev,s)=>{if(s.mode==='ob'){const v=String(s.key).split('.').reduce((o,k)=>o==null?o:o[k],dev.ob);return v==null||v===''||isNaN(+v)?null:+v}if(s.mode==='f'){if(dev.f[s.key+'_c'])return parseDMY(dev.f[s.key+'_t']);const v=dev.f[s.key];return v==null||v===''||isNaN(+v)?null:+v}const v=dev[s.key];return v==null||v===''?null:+v};
function calMarks(pid){const pids=pid?[pid]:myPids(),m={};DB.visits.forEach(v=>{if(pids.includes(v.pid))m[v.date]=(m[v.date]||0)|1});DB.points.forEach(x=>{if(x.st==='open'&&x.due!=null&&pids.includes(x.pid))m[x.due]=(m[x.due]||0)|2});return m}
SHEETS.cal=(dev,s)=>{const typed=dev.f.cal_t||'',to=parseDMY(typed);if(to!=null&&s.seen!==typed){s.seen=typed;s.mo=calMonth(to)}
 const t0=dt(0),first=new Date(Date.UTC(t0.getUTCFullYear(),t0.getUTCMonth()+(s.mo||0),1)),y=first.getUTCFullYear(),m=first.getUTCMonth(),n=new Date(Date.UTC(y,m+1,0)).getUTCDate(),sel=calVal(dev,s),ui=s.mode==='ui',marks=ui?calMarks(s.pid):{};
 let cells='<i></i>'.repeat(first.getUTCDay());
 for(let d=1;d<=n;d++){const o=Math.round((Date.UTC(y,m,d)-BASE)/864e5),mk=marks[o]||0;
  cells+=`<button type="button" class="cd${o===0?' now':''}${o<0?' past':''}${to===o?' typed':''}" data-a="calset" data-v="${o}" aria-pressed="${sel===o}" aria-label="${d} ${MONF[m]} ${y}${mk&1?', a visit':''}${mk&2?', points due':''}"><b>${d}</b>${mk?`<span>${mk&1?'<i class="v"></i>':''}${mk&2?`<i class="d${o<0?' late':''}"></i>`:''}</span>`:''}</button>`}
 return {title:ui?'Visits by date':s.key==='kd_fr'?'From which date':s.key==='kd_to'?'Up to which date':'By which date',sub:ui?'Choose a day: its visits, and the points that fall due on it':'Tap the day, or type it',
  body:`<div class="calw"><div class="calh"><button type="button" class="ib" data-a="calmo" data-v="-1" aria-label="The month before">${ic('back')}</button><b>${MONF[m]} ${y}</b><button type="button" class="ib" data-a="calmo" data-v="1" aria-label="The month after">${ic('chev')}</button></div>
   <div class="calg wd">${DOW.map(w=>`<span>${w}</span>`).join('')}</div><div class="calg">${cells}</div>
   ${ui?`<div class="legend"><span><i class="sw gold"></i>a visit</span><span><i class="sw due"></i>points due</span><span><i class="sw late"></i>past their date</span></div>`:''}
   <div class="dmy"><input class="inp" id="${dev.id}_cal_t" data-m="cal_t" data-ri="1" value="${esc(typed)}" placeholder="dd mm yy" inputmode="numeric" autocomplete="off" aria-label="Date, as day month year"><span class="f12 ${typed&&to==null?'c-bad':'mu'}">${typed&&to!=null?esc(fdw(to))+' '+dt(to).getUTCFullYear():typed?'not a date yet':'or type it: day month year, e.g. 25 11 26'}</span>${to!=null?Bt('Use','calset',to,'sm gold use','check'):''}</div></div>`,
  foot:Bt(s.back?'Back':'Cancel','close',null,'ghost')+(ui&&sel!=null?Bt('All dates','calclear',null,'','x'):'')+Bt('Today','calset',0,'','clock')}};
SHEETS.sitepts=(dev,s)=>{const p=pOf(s.id),list=sitePts(p);return {title:'Points for the whole site',sub:p.name+' · not tied to one room',body:`<div class="rows">${list.map(x=>ptRow(x,dev)).join('')||empty('Nothing here.')}</div>`,foot:Bt('Close','close',null,'ghost')}};
/* one searchable list for a long choice: who a point is for, which room it is in */
function pickOpts(s){const p=pOf(s.pid);if(!p)return [];if(s.src==='area')return [['','Whole site','not tied to one room']].concat(p.ents.map(e=>[e.id,e.n,e.ty&&e.ty!==e.n?e.ty:'']));
 const o=[...new Set(p.plan.filter(x=>x.ag).map(x=>x.ag))].map(a=>[a,agN(a),p.plan.filter(x=>x.ag===a).map(x=>TX[x.t].n).join(', ')]);o.push(['client',p.client.n||'Client','Client']);
 [...new Set([p.principal,...p.designers,...p.coords])].filter(Boolean).forEach(u=>o.push([u,stf(u).full||stf(u).n,'Revert'+(roleLabel(stf(u))?' · '+roleLabel(stf(u)):'')]));return o}
SHEETS.pick=(dev,s)=>{const q=(dev.f.pk_q||'').trim().toLowerCase(),all=pickOpts(s),list=all.filter(o=>!q||(o[1]+' '+o[2]).toLowerCase().includes(q)),now=dev.f[s.key];
 return {title:s.src==='area'?'Which room':'Who is it for',sub:pOf(s.pid).name+' · '+plural(all.length,'choice'),body:`<div class="pksearch">${ic('search')}<input class="inp" id="${dev.id}_pk_q" data-m="pk_q" data-ri="1" value="${esc(dev.f.pk_q||'')}" placeholder="Search" autocomplete="off" aria-label="Search"></div>
  <div class="rows pklist">${list.map(o=>`<button type="button" class="rw lk ck" data-a="pickset" data-v="${esc(o[0])}" aria-pressed="${now!=null&&String(now)===String(o[0])}"><i class="box">${ic('check')}</i><div class="m"><div class="t1">${esc(o[1])}</div>${o[2]?`<div class="t2">${esc(o[2])}</div>`:''}</div></button>`).join('')||empty('Nothing matches.','search')}</div>
  ${s.src==='for'&&s.vendor?`<button type="button" class="btn blk" data-a="sheet" data-v="vendor|${s.vendor}">${ic('plus')}<span>A vendor outside the project</span></button>`:''}`}};
/* notifications: what reached me, newest first; a tap goes to the thing itself */
const NOTEI={drawing_question:'chat',drawing_approval_needed:'check',point_done:'cam',point_change:'refresh',bill_submitted:'bill',drawing_released:'dwg',drawing_client:'dwg',mom_party_pdf:'mom',client_item:'hand',remind:'bell',invite:'user',bill_asked:'bill',bill_returned:'bill',bill_accepted:'bill',bill_paid:'bill'};
SHEETS.notes=(dev,s)=>{const list=DB.notes||[],fresh=s.fresh||[];return {title:'Notifications',sub:fresh.length?plural(fresh.length,'new one')+' since you last looked':'What reached you, newest first',
 body:`<div class="rows">${list.map(n=>`<button type="button" class="rw lk nt ${fresh.includes(n.id)?'unr':''}" data-a="noteopen" data-v="${n.id}"><span class="mi">${ic(NOTEI[n.ev]||'bell')}</span><div class="m"><div class="t1"><span class="tx">${esc(n.text)}</span></div><div class="t2">${n.on===0?'today':fd(n.on)} · ${esc(n.at||'')}${fresh.includes(n.id)?' · <b class="c-bad">new</b>':''}</div></div><div class="r">${n.ref?ic('chev','mu'):''}</div></button>`).join('')||empty('Nothing has reached you yet.','bell')}</div>`,foot:Bt('Close','close',null,'ghost')}};
/* the MOM of a project as a PDF: every visit or one, every party or one agency, open points or all of them */
SHEETS.mompdf=(dev,s)=>{const p=pOf(s.id),f=dev.f,vs=DB.visits.filter(v=>v.pid===p.id).sort((a,b)=>b.no-a.no),pts=DB.points.filter(x=>x.pid===p.id),keys=[...new Set(pts.map(partyKey))];
 const n=pts.filter(x=>(!f.pf_v||x.vid===f.pf_v)&&(!f.pf_p||partyKey(x)===f.pf_p)&&(f.pf_st==='all'||x.st==='open')).length;
 return {title:'MOM as a PDF',sub:p.name,body:fld('Visit',fsel(dev,'pf_v',vs.map(v=>[v.id,'Visit '+v.no+' · '+fdw(v.date)]),'All visits, and points raised from the office'))+fld('For',fsel(dev,'pf_p',keys.map(k=>[k,partyName(p,pts.find(x=>partyKey(x)===k))]).sort((a,b)=>a[1].localeCompare(b[1])),'All parties'),'Choose one agency for its own list.')
  +fld('Points',chips(dev,'pf_st',[['open','Open only'],['all','Open and closed']]))+`<div class="note">${ic('file')}<span><b>${plural(n,'point')}</b> in this PDF, each with its own number in this project. A closed point shows its photo before and after.</span></div>`,foot:cancelB()+Bt('Open the PDF','dopdf',p.id,'gold','file')}};
SHEETS.offerdone=(dev,s)=>{const p=pOf(s.pid),l=p.lines.find(x=>x.id===s.lid);return {title:'Mark the work done?',sub:entN(p,l.e)+' · '+TX[l.t].n,body:`<div class="note ok">${ic('check')}That was the last open point on this cell. If the work itself is finished, mark the line done now.</div>`,foot:Bt('Not yet','close',null,'ghost')+Bt('Mark done','markdone',s.pid+'|'+s.lid,'gold','check')}};

SHEETS.askbill=(dev,s)=>{const f=dev.f,p=pOf(f.ab_pid||s.pid),ags=p?[...new Set(p.plan.filter(x=>x.ag).map(x=>x.ag))]:[];
 return {title:'Ask for a bill',sub:'The agency uploads only against this request. It cannot start one.',body:(s.pid?'':fld('Project',fsel(dev,'ab_pid',myProjects().filter(x=>x.onb).map(x=>[x.id,x.name]),'Choose')))
  +fld('Agency',fsel(dev,'ab_ag',ags.map(a=>[a,agN(a)+' · '+p.plan.filter(x=>x.ag===a).map(x=>TX[x.t].n).join(', ')]),'Choose'))+fld('What is the bill for',fin(dev,'ab_what','e.g. Carpentry, stage 1'))+fld('Up to what amount (optional)',fin(dev,'ab_upto','₹',1))
  +fld('Billed to',chips(dev,'ab_to',[['client','The client'],['revert','Revert']]),p?'Default of this project: '+(p.billedTo==='client'?'the client':'Revert')+'. Change it for this bill if needed.':''),foot:cancelB()+Bt('Ask on WhatsApp','doaskbill',s.pid||'','gold','wa')}};

SHEETS.bill=(dev,s)=>{const b=billOf(s.id),p=pOf(b.pid),f=dev.f,st=BS[b.st],own=can('money'),pd=paid(b);
 let act='',foot='';
 if(b.st==='asked'||b.st==='returned'){act=(b.st==='returned'?`<div class="note bad">${ic('alert')}Returned: ${esc(b.reason)}</div>`:`<div class="note wait">${ic('clock')}Asked ${fd(b.askedOn)}. Waiting for ${esc(agN(b.ag))} to upload.</div>`)
   +`<div class="lbl mt">Upload on the agency’s behalf</div>`+fld('Bill number',fin(dev,'ub_no','e.g. MF/118'))+fld('Amount',fin(dev,'ub_amt','₹',1))+`<div class="chips">${tog(dev,'ub_doc','Photo or PDF of the bill','cam')}</div>`;foot=Bt('Submit bill','doupload',b.id+'|staff','gold','check')}
 if(b.st==='submitted'){act=fld('If it must go back, say why',fin(dev,'rb_reason','e.g. GST number missing'));foot=Bt('Return','doreview',b.id+'|0','bad ghost')+Bt('Accept','doreview',b.id+'|1','gold','check')}
 if((b.st==='accepted'||b.st==='part_paid')){act=own?`<div class="lbl mt">Record a payment · balance ${inr(b.amount-pd)}</div>`+fld('Amount',fin(dev,'py_amt','₹',1))+fld('Paid by',chips(dev,'py_by',[['client','The client'],['revert','Revert']]))+fld('Mode',chips(dev,'py_mode',[['Bank transfer','Bank transfer'],['UPI','UPI'],['Cheque','Cheque'],['Cash','Cash']]))+`<div class="chips">${tog(dev,'py_proof','Attach proof','file')}</div>`
   :`<div class="note">${ic('lock')}Payments are recorded by the people given access to amounts.</div>`;foot=own?Bt('Record payment','dopay',b.id,'gold','rupee'):''}
 return {title:agN(b.ag)+' · '+TX[b.t].n,sub:p.name+' · '+b.what,body:`<div class="kv"><div><span>Status</span>${pill(st[0],st[1])}</div><div><span>Amount</span>${b.amount!=null?money(b.amount):'<span class="mu">not uploaded</span>'}</div>${b.upto?`<div><span>Asked up to</span>${money(b.upto)}</div>`:''}<div><span>Bill</span><b>${b.no?esc(b.no)+' · '+fd(b.date):'—'}</b></div><div><span>Asked by</span><b>${esc(stf(b.askedBy).n)} · ${fd(b.askedOn)}</b></div></div>
  ${fld('Billed to',`<div class="chips">${[['client','The client'],['revert','Revert']].map(o=>`<button type="button" class="chip" data-a="billto" data-v="${b.id}|${o[0]}" aria-pressed="${b.billedTo===o[0]}" ${b.st==='paid'?'disabled':''}>${o[1]}</button>`).join('')}</div>`)}
  ${b.no?`<div class="docrow">${ic('file')}<span><b>${esc(b.no)}.jpg</b> · photographed bill</span></div>`:''}
  ${b.pay.length?`<div class="lbl mt">Payments</div><div class="rows">${b.pay.map(x=>`<div class="rw"><div class="m"><div class="t1">${money(x.amount,'c-ok')}</div><div class="t2">${fd(x.on)} · paid by <b>${x.by==='client'?'the client':'Revert'}</b> · ${esc(x.mode)}${x.proof?' · proof attached':''}${x.by==='revert'&&b.billedTo==='client'?' · <span class="c-wait">to recover from the client</span>':''}</div></div></div>`).join('')}</div>`:''}${act}`,foot:foot||Bt('Close','close',null,'ghost')}};

SHEETS.pdf=(dev,s)=>({title:s.kind==='open'?'Open points PDF':'MOM PDF',sub:s.kind==='points'?'The points of the project, as chosen':'What the party receives on WhatsApp',wide:true,body:pdfDoc(s.kind,s.a,s.b,s),foot:Bt('Close','close',null,'ghost')});
SHEETS.view=(dev,s)=>{const d=dOf(s.id);return {title:sheetNo(d)+' '+d.title,sub:pOf(d.pid).name,wide:true,body:dwgPaper(d),foot:Bt('Close','close',null,'ghost')}};
SHEETS.addtrade=(dev,s)=>({title:'Add a trade',sub:'Setup · trades',body:fld('Name',fin(dev,'nt_n','e.g. Modular kitchen'))+fld('Name in Gujarati',fin(dev,'nt_gu','ગુજરાતી'))+fld('Name in Hindi',fin(dev,'nt_hi','हिंदी')),foot:cancelB()+Bt('Add','doaddtrade',null,'gold','plus')});
SHEETS.addagency=(dev,s)=>({title:'Add an agency',sub:s.back?'It is kept in Setup › Agencies and can be chosen on every project':'Setup · agencies and their people',body:fld('Firm name',fin(dev,'na_n','e.g. Vishwakarma Wood Works'))+fld('Trade',fsel(dev,'na_t',TRADES.map(t=>[t.id,t.n]),'Choose'))+fld('Contact person',fin(dev,'na_p','Name'))+fld('WhatsApp number',fin(dev,'na_ph','98xxx xxxxx',1))+fld('Language',chips(dev,'na_l',[['gu','ગુજરાતી'],['hi','हिंदी'],['en','English']])),foot:cancelB()+Bt('Add','doaddagency',null,'gold','plus')});

/* ---------- New Project › Site (15 Dec 2026): a new room or zone type, and every saved one to pick from ---------- */
SHEETS.etnew=(dev,s)=>{const tr=dev.f.et_tr||[];return {title:'New room or zone',sub:'Saved for every project · added to this one now',
 body:fld('Name',fin(dev,'et_n','e.g. Walk-in wardrobe'))+fld('Kind of site',chips(dev,'et_k',etKinds()),'Offered first on sites of this kind; every kind can pick it from More.')
  +fld('Trades usually in it',`<div class="chips">${TRADES.map(t=>`<button type="button" class="chip tg sm" data-a="ettr" data-v="${t.id}" aria-pressed="${tr.includes(t.id)}">${ic('check')}${esc(t.n)}</button>`).join('')}</div>`,'Pre-ticked in the Trades step. Setup › Room types changes them later.'),
 foot:cancelB()+Bt('Save and add','doetnew',null,'gold','check')}};
SHEETS.etmore=(dev,s)=>{const ob=dev.ob||{ents:[],kind:'any'},q=(dev.f.em_q||'').trim().toLowerCase(),kind=ob.kind==='other'?'any':ob.kind,
  all=[...ETYPES.map(t=>[t.n,t.kind,t.tr]),...EXTRAS.filter(n=>!ETX[n]).map(n=>[n,'any',[]])],
  list=all.filter(x=>!q||x[0].toLowerCase().includes(q)),inList=n=>ob.ents.filter(e=>e.n.replace(/ \d+$/,'')===n).length,
  groups=[kind,'any',...etKinds(true).map(k=>k[0])].filter((k,i,a)=>a.indexOf(k)===i).map(k=>[k,list.filter(x=>x[1]===k)]).filter(g=>g[1].length),
  row=x=>{const c=inList(x[0]),tr=x[2].map(t=>TX[t]&&TX[t].s).filter(Boolean).join(' · ');
   return `<button type="button" class="rw lk" data-a="etpick" data-v="${esc(x[0])}"><i class="box">${ic('plus')}</i><div class="m"><div class="t1">${esc(x[0])}</div>${tr?`<div class="t2">${esc(tr)}</div>`:''}</div>${c?pill(c+' in the list','ok'):''}</button>`};
 return {title:'All rooms and zones',sub:plural(all.length,'saved type')+' · tap to add it to this project',
  body:`<div class="pksearch">${ic('search')}<input class="inp" id="${dev.id}_em_q" data-m="em_q" data-ri="1" value="${esc(dev.f.em_q||'')}" placeholder="Search" autocomplete="off" aria-label="Search"></div>
  <div class="pklist etm" data-sc="etmore">${groups.map(g=>`<div class="lbl">${esc(kindName(g[0]))} · ${g[1].length}</div><div class="rows">${g[1].map(row).join('')}</div>`).join('')
   ||empty('Nothing saved by that name.','search')+(q&&canRoomTypes()?`<button type="button" class="btn blk" data-a="etnew" data-v="${esc(dev.f.em_q.trim())}">${ic('plus')}<span>Save “${esc(dev.f.em_q.trim())}” as a new room or zone</span></button>`:'')}</div>`,
  foot:(canRoomTypes()?Bt('New room or zone','etnew',null,'ghost','plus'):'')+Bt('Done','close',null,'gold','check')}};

/* ---------- New Project › Project and Setup › Site types (18 Dec 2026): a type of site; New Project › Site: the room list as a preset ---------- */
SHEETS.kindedit=(dev,s)=>{const k=s.id?kindOf(s.id):null;return {title:k?'Change the type of site':'New type of site',sub:k?'Setup · types of site · projects of this type keep it':'Saved for every project'+(s.ob?' · chosen for this one now':''),
 body:fld('Name',fin(dev,'kd_n','e.g. School'))+(k&&k.sys?'':fld('Picture on the project card',chips(dev,'kd_art',KART),'The building drawn on the project’s card, on the desk and in the app.'))
  +(k?'':`<div class="note">${ic('info')}<span>Then, in the Site step, add its rooms and zones (Classroom, Staff room…) with Add, and save the list as a preset for the next project of this type.</span></div>`),
 foot:cancelB()+Bt(k?'Save':s.ob?'Save and choose':'Save','dokindsave',k?k.id:'','gold','check')}};
SHEETS.presetsave=(dev,s)=>{const ob=dev.ob,rows=presetRows(ob),taken=PRESETS.map(p=>p.n);
 return {title:'Save as a preset',sub:'For the next '+kindName(ob.kind)+' projects · one tap fills the list',
 body:fld('Preset name',fin(dev,'ps_n','e.g. School, 12 classrooms'),'The same name as a saved preset replaces its list. Saved: '+taken.join(' · '))
  +`<div class="lbl mt">It fills · ${plural(rows.reduce((n,r)=>n+r[1],0),'room and zone','rooms and zones')} + Whole site</div><div class="chips ro">${rows.map(r=>`<span class="chip">${esc(r[0])}${r[1]>1?' × '+r[1]:''}</span>`).join('')}<span class="chip">Whole site</span></div>`
  +`<div class="note">${ic('info')}<span>Rooms are kept by their type: Classroom 1 and Classroom 2 become Classroom × 2. A room of a type that is not saved is kept as Other room.</span></div>`,
 foot:cancelB()+Bt('Save','dopresetsave',null,'gold','check')}};

/* ---------- Setup › Drawing sets and Agencies: add, change, archive (3 Dec 2026) ---------- */
SHEETS.dtedit=(dev,s)=>({title:s.i==null?'Add a drawing':'Change the drawing',sub:'Setup · standard drawing sets · proposed at onboarding for its trade',
 body:`<div class="two">${fld('Code',fin(dev,'dt_code','e.g. EL'),'1 to 8 letters or digits; sheet numbers are made from it (EL-01)')+fld('Due after (days)',fin(dev,'dt_off','e.g. 9',1),'days after onboarding')}</div>`
  +fld('Drawing',fin(dev,'dt_n','e.g. Electrical layout'))+fld('Trade',fsel(dev,'dt_t',[['','General set (every project)']].concat(TRADES.map(t=>[t.id,t.n]))))
  +`<div class="sw-rows"><button type="button" class="sw-row" data-a="dtsw" data-v="client" aria-pressed="${!!dev.f.dt_client}"><i class="switch"></i><div><b>For the client</b><small>the client sees it in the app</small></div></button>
   <button type="button" class="sw-row" data-a="dtsw" data-v="appr" aria-pressed="${!!(dev.f.dt_client&&dev.f.dt_appr)}" ${dev.f.dt_client?'':'disabled'}><i class="switch"></i><div><b>The client approves</b><small>only for a drawing shown to the client</small></div></button></div>`,
 foot:cancelB()+Bt(s.i==null?'Add':'Save','dodtsave',s.i==null?'':s.i,'gold','check')});
SHEETS.agedit=(dev,s)=>{const f=dev.f,n=+f.agp_count||0;
 return {title:s.id?'Change the agency':'Add an agency',sub:'Setup · agencies and their people',
 body:fld('Firm name',fin(dev,'ag_n','e.g. Vishwakarma Wood Works'))
  +fld('Trades it does','<div class="chips">'+TRADES.map(t=>`<button type="button" class="chip tg sm" data-a="agtr" data-v="${t.id}" aria-pressed="${(f.ag_tr||[]).includes(t.id)}">${ic('check')}${esc(t.n)}</button>`).join('')+'</div>','tick every trade; it is offered on a project for each of them')
  +fld('Language of its messages',chips(dev,'ag_l',[['gu','ગુજરાતી'],['hi','हिंदी'],['en','English']]))
  +fld('People','<div class="rows">'+Array.from({length:n},(_,i)=>`<div class="two agp">${fin(dev,'agp_n_'+i,'Name')}<div class="row">${fin(dev,'agp_ph_'+i,'98xxx xxxxx',1)}${Bt('','agdelp',i,'sm ghost','x')}</div></div>`).join('')+'</div>'+Bt('Add a person','agaddp',null,'sm','plus'),'the first person gets the agency’s messages; each signs in to the app with their own number'),
 foot:cancelB()+Bt(s.id?'Save':'Add','doagsave',s.id||'','gold','check')}};
SHEETS.archive=(dev,s)=>({title:s.title,sub:s.sub,body:`<p>${s.text}</p><div class="note">${ic('info')}<span>They can be restored at any time: open the Archived filter, tick them, and choose Restore in the menu.</span></div>`,
 foot:cancelB()+Bt('Archive',s.a,s.v,'gold','check')});

/* ---------- onboarding: one guided screen, six steps (phase1_adoption §5.2). It calls the same two methods the API will: proposal and onboard. ---------- */
let OBU=0;
function obStart(dev,pid){const p=pid?pOf(pid):null;
 const ob={pid:p?p.id:null,step:1,name:p?p.name:'',client:p?p.client.n:'',cphone:p&&p.client.contacts[0]?p.client.contacts[0].ph:'',address:p?p.address:'',area:p?p.area:'',kind:p?p.kind:'home',label:p?p.label:'',billedTo:p?p.billedTo:'client',
  principal:p?p.principal:'s1',designers:p?[...p.designers]:[],coords:p?[...p.coords]:[],preset:null,ents:[],tr:{},ticks:{},dr:[],inv:{},nd:''};
 TRADES.forEach(t=>{const pl=p&&planOf(p,t.id);ob.tr[t.id]={on:p&&p.onb?!!pl:DEFAULT_TRADES.includes(t.id),ag:pl?pl.ag||'':'',by:pl&&pl.by!=null?pl.by:7,had:!!pl}});
 if(p){p.ents.forEach(e=>{const u=++OBU;ob.ents.push({u,n:e.n,ty:e.ty,id:e.id});TRADES.forEach(t=>{ob.ticks[u+'|'+t.id]=p.lines.some(l=>l.e===e.id&&l.t===t.id)})});
  DB.drawings.filter(d=>d.pid===p.id).forEach(d=>ob.dr.push({code:d.code,n:d.title,t:d.t||'',on:true,ds:d.ds,due:d.due,client:d.forClient,appr:d.needsApproval,exists:true}))}
 dev.ob=ob;return ob}
function obPreset(ob,name){const ps=PRESETS.find(x=>x.n===name);ob.preset=name;ob.kind=ps.kind==='other'?ob.kind:ps.kind;ob.ents=ob.ents.filter(e=>e.id||e.task);
 ps.e.forEach(([ty,c,f])=>{for(let i=1;i<=c;i++)ob.ents.push({u:++OBU,n:c>1?ty+' '+(i+(f||1)-1):ty,ty})});
 if(!ob.ents.some(e=>e.ty==='Whole site'))ob.ents.push({u:++OBU,n:'Whole site',ty:'Whole site'});if(!ob.label)ob.label=name}
const obTick=(ob,e,t)=>ob.ticks[e.u+'|'+t]!==undefined?ob.ticks[e.u+'|'+t]:(ETX[e.ty]||ETX['Other room']).tr.includes(t);
const obTrades=ob=>TRADES.filter(t=>ob.tr[t.id]&&ob.tr[t.id].on).map(t=>t.id);
function obDrawings(ob){const want=['',...obTrades(ob)],ds=ob.designers.length?ob.designers:[(DB.staff.find(u=>has(u,'designer'))||{id:''}).id];
 ob.dr=ob.dr.filter(d=>d.exists||d.custom||want.includes(d.t));
 DTYPES.filter(x=>!x.arch&&want.includes(x.t)).forEach(x=>{if(ob.dr.some(d=>d.code===x.code))return;const first=DTYPES.find(y=>y.t===x.t)===x,svc=['elec','plmb','ac','av'].includes(x.t);
  ob.dr.push({code:x.code,n:x.n,t:x.t,on:x.client||first,ds:svc&&ds[1]?ds[1]:ds[0],due:x.off,client:x.client,appr:x.appr})});
 ob.dr.sort((a,b)=>want.indexOf(a.t)-want.indexOf(b.t))}
const OBSTEPS=['Project','Team','Site','Trades','Drawings','Review'];
/* what stops the wizard: a name is needed; the client is optional, but a number needs the client's name with it */
const obCheck=ob=>!ob.name.trim()?'Give the project a name first.':(ob.cphone||'').trim()&&!ob.client.trim()?'Type the client’s name with the number, or clear the number.':'';
function obWizard(dev){const ob=dev.ob,s=ob.step,edit=!!ob.pid&&pOf(ob.pid).onb;let body='';
 const mo=(path,val,ph,cls)=>`<input class="inp ${cls||''}" id="ob_${dev.id}_${path.replace(/\W/g,'_')}" data-mo="${path}" value="${esc(val||'')}" placeholder="${esc(ph||'')}" autocomplete="off">`;
 const msel=(path,val,opts,ph)=>`<select class="inp" id="ob_${dev.id}_${path.replace(/\W/g,'_')}" data-mo="${path}" data-r="1">${ph!=null?`<option value="">${esc(ph)}</option>`:''}${opts.map(o=>`<option value="${esc(o[0])}" ${String(val)===String(o[0])?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
 const pick=(key,val,opts)=>`<div class="chips">${opts.map(o=>`<button type="button" class="chip" data-a="obset" data-v="${key}=${o[0]}" aria-pressed="${String(val)===String(o[0])}">${esc(o[1])}</button>`).join('')}</div>`;
 const multi=(key,arr,list)=>`<div class="chips">${list.map(u=>`<button type="button" class="chip tg" data-a="obmulti" data-v="${key}=${u.id}" aria-pressed="${arr.includes(u.id)}">${ic('check')}${esc(u.n)}</button>`).join('')}</div>`;
 if(s===1)body=`<div class="fgrid">${fld('Project name',mo('name',ob.name,'e.g. Shah Residence'))}${fld('Client (optional)',mo('client',ob.client,'e.g. Mr. Nirav Shah'))}${fld('Client’s WhatsApp number (optional)',mo('cphone',ob.cphone,'98xxx xxxxx'),'For the invitation and the sign-in code. Both can be added later in Project configuration.')}${fld('Area',mo('area',ob.area,'e.g. Bopal'))}</div>
  ${fld('Site address',mo('address',ob.address,'Flat, building, road'))}${fld('Type of site',`<div class="chips">${kindsOffered(ob.kind).map(k=>`<button type="button" class="chip" data-a="obset" data-v="kind=${esc(k.id)}" aria-pressed="${ob.kind===k.id}">${esc(k.id==='other'?'Other':k.n)}</button>`).join('')}</div>`
   +(canRoomTypes()?`<div class="obaddh mt">${Bt('Add','kindnew','ob','sm pri','plus')}<span class="mu f12">a type of site that is not listed (School…): it is saved for every project</span></div>`:''))}
  ${fld('Bills are normally addressed to',pick('billedTo',ob.billedTo,[['client','The client'],['revert','Revert']]),'A default for this project. It can be changed bill by bill.')}`;
 if(s===2){const ds=DB.staff.filter(u=>has(u,'designer')),cs=DB.staff.filter(u=>has(u,'coordinator'));
  body=fld('Principal consultant',pick('principal',ob.principal,DB.staff.filter(u=>has(u,'principal')).map(u=>[u.id,u.n])),'Approves every drawing release.')+fld('Designers',multi('designers',ob.designers,ds),'Each gets the drawings assigned to them on their list.')
   +fld('Coordinators (one or more)',multi('coords',ob.coords,cs),'Keep the agency board and chase open items.')+`<div class="note">${ic('lock')}This is where access comes from: only these people, the agencies of step 4 and the client see this project. Owners and the principal see all projects.</div>`}
 if(s===3){const tasks=ob.pid?pOf(ob.pid).tasks.filter(t=>!/^\d|MOM/i.test(t.n)&&!ob.ents.some(e=>e.task===t.n)):[];
  body=fld('Start from a preset',`<div class="chips">${[...PRESETS].sort((a,b)=>(b.kind===ob.kind)-(a.kind===ob.kind)).map(x=>`<button type="button" class="chip" data-a="obpreset" data-v="${esc(x.n)}" aria-pressed="${ob.preset===x.n}">${esc(x.n)}</button>`).join('')}</div>`,'One tap fills the list; then rename, remove or add.')
   +(tasks.length?`<div class="note gold">${ic('layers')}<span>Earlier room tasks of this project. Use one as an entity instead of creating a second: ${tasks.map(t=>`<button type="button" class="chip" data-a="obtask" data-v="${esc(t.n)}">${ic('plus')}${esc(t.n)}</button>`).join(' ')}</span></div>`:'')
   +`<div class="lbl mt">Rooms and zones · ${ob.ents.length} · one task each</div><div class="entlist">${ob.ents.map((e,i)=>`<div class="entrow">${mo('ents.'+i+'.n',e.n,'Name')}${msel('ents.'+i+'.ty',e.ty,[...ETYPES.map(t=>[t.n,t.n]),...(e.ty&&!ETX[e.ty]?[[e.ty,e.ty]]:[])])}${e.id?pill('exists','plain'):e.task?pill('earlier task','gold'):`<button type="button" class="ib" data-a="obdel" data-v="${i}" aria-label="Remove">${ic('x')}</button>`}</div>`).join('')||empty('Pick a preset or add rooms one by one.','grid')}</div>
   ${canRoomTypes()&&presetRows(ob).length?`<div class="obsave">${Bt('Save this list as a preset','presetsave',null,'sm ghost','layers')}<span class="mu f12">one tap fills it on the next ${esc(kindName(ob.kind))} project</span></div>`:''}
   <div class="obaddh mt">${canRoomTypes()?Bt('Add','etnew',null,'sm pri','plus')+'<span class="mu f12">a room or zone that is not listed: it is saved for every project</span>':'<span class="lbl">Add</span>'}</div>
   <div class="chips clip2">${[...new Set([...ETYPES.filter(t=>t.kind===ob.kind||t.kind==='any').map(t=>t.n),...EXTRAS])].map(n=>`<button type="button" class="chip" data-a="obadd" data-v="${esc(n)}">${ic('plus')}${esc(n)}</button>`).join('')}<button type="button" class="chip more" data-a="etmore" aria-label="All rooms and zones">More${ic('plus')}</button></div>
   <div class="note">${ic('info')}A “Whole site” entity carries work that belongs to no single room: main board, main lines, final cleaning. No measurements in this release.</div>`}
 if(s===4){const on=obTrades(ob),off=TRADES.filter(t=>!ob.tr[t.id]||!ob.tr[t.id].on);
  body=`<div class="lbl">Trades on this project · ${on.length}</div><div class="trlist">${on.map(t=>{const x=ob.tr[t],ags=DB.agencies.filter(a=>!a.arch&&a.tr.includes(t));return `<div class="trrow"><button type="button" class="chip tg" data-a="obtrade" data-v="${t}" aria-pressed="true">${ic('check')}${esc(TX[t].n)}</button>${msel('tr.'+t+'.ag',x.ag,ags.map(a=>[a.id,agLbl(a)]),'Undecided')}
    ${x.ag?`<span class="t2">${esc(agOf(x.ag).people.map(p=>p.n).join(', '))}</span>`:`<span class="t2 c-wait">decide by</span><button type="button" class="chip calc" data-a="cal" data-v="ob|tr.${t}.by" aria-pressed="true" aria-label="Choose the date to decide the ${esc(TX[t].n)} agency">${ic('cal')}${esc(fd(x.by==null?7:+x.by))}</button>`}</div>`}).join('')}</div>
   <div class="chips mt">${off.map(t=>`<button type="button" class="chip" data-a="obtrade" data-v="${t.id}">${ic('plus')}${esc(t.n)}</button>`).join('')}${can('setup')?`<button type="button" class="chip gold" data-a="sheet" data-v="addtrade">${ic('plus')}New trade</button>`:''}</div>
   <div class="lbl mt">Which trade works in which room · pre-ticked from each room type · untick what does not apply</div>
   <div class="gw"><table class="gr tks"><thead><tr><th></th>${on.map(t=>`<th><div class="gh">${esc(TX[t].s)}</div></th>`).join('')}</tr></thead><tbody>${ob.ents.map(e=>`<tr><th><div class="ge">${esc(e.n)}</div></th>${on.map(t=>`<td><button type="button" class="tk" data-a="obtick" data-v="${e.u}|${t}" aria-pressed="${obTick(ob,e,t)}" aria-label="${esc(e.n+' '+TX[t].n)}">${ic('check')}</button></td>`).join('')}</tr>`).join('')}</tbody></table></div>
   <p class="mu f12">${ob.ents.reduce((n,e)=>n+on.filter(t=>obTick(ob,e,t)).length,0)} work lines will exist, one per tick, each carrying its trade’s agency.</p>`}
 if(s===5){const grp={};ob.dr.forEach((d,i)=>(grp[d.t]=grp[d.t]||[]).push([d,i]));const ds=DB.staff.filter(u=>ob.designers.includes(u.id)||has(u,'designer'));
  body=`<div class="lbl">Drawings needed · ${ob.dr.filter(d=>d.on).length} ticked of ${ob.dr.length}</div>${Object.keys(grp).map(t=>`<div class="dgrp"><div class="dgh">${t?esc(TX[t].n)+' · '+(ob.tr[t].ag?esc(agN(ob.tr[t].ag)):'<span class="c-bad">undecided</span>'):'General set'}</div>
   ${grp[t].map(([d,i])=>`<div class="drow ${d.on?'on':''}"><button type="button" class="tk" data-a="obdraw" data-v="${i}" aria-pressed="${d.on}" ${d.exists?'disabled':''} aria-label="${esc(d.n)}">${ic('check')}</button><span class="sheet">${d.code}</span><span class="dn">${esc(d.n)}${d.exists?' <i class="mu">(exists)</i>':''}</span>
    ${d.on&&!d.exists?`${msel('dr.'+i+'.ds',d.ds,ds.map(u=>[u.id,u.n]))}<span class="duectl"><button type="button" class="ib" data-a="obdue" data-v="${i}|-1" aria-label="Earlier">−</button><b class="mono">${fd(d.due)}</b><button type="button" class="ib" data-a="obdue" data-v="${i}|1" aria-label="Later">+</button></span>
    <button type="button" class="chip tg sm" data-a="obflag" data-v="${i}|client" aria-pressed="${d.client}">${ic('check')}client</button><button type="button" class="chip tg sm" data-a="obflag" data-v="${i}|appr" aria-pressed="${d.appr}" ${d.client?'':'disabled'}>${ic('check')}approval</button>`:''}</div>`).join('')}</div>`).join('')}
   <div class="addrow">${mo('nd',ob.nd,'Add a drawing by name, e.g. Bar counter details')}${Bt('Add','obadddraw',null,'','plus')}</div>
   <div class="note">${ic('info')}Designer and due date are pre-filled from the standard set and the team, so most rows need only the tick. “client” = the client receives it; “approval” = the client must approve it.</div>`}
 if(s===6){const on=obTrades(ob),lines=ob.ents.reduce((n,e)=>n+on.filter(t=>obTick(ob,e,t)).length,0),und=on.filter(t=>!ob.tr[t].ag),ags=[...new Set(on.map(t=>ob.tr[t].ag).filter(Boolean))];
  body=`<div class="sumgrid"><div><b class="num">${ob.ents.length}</b><span>rooms and zones</span></div><div><b class="num">${on.length}</b><span>trades${und.length?` · <i class="c-bad">${und.length} undecided</i>`:''}</span></div><div><b class="num">${lines}</b><span>work lines</span></div><div><b class="num">${ob.dr.filter(d=>d.on).length}</b><span>drawings on the list</span></div></div>
   <div class="kv"><div><span>Project</span><b>${esc(ob.name||'—')} · ${esc(ob.label||kindName(ob.kind))}</b></div><div><span>Client</span><b>${esc(ob.client||'not added yet')}</b></div><div><span>Team</span><b>${esc([ob.principal,...ob.designers,...ob.coords].filter((v,i,a)=>a.indexOf(v)===i).map(x=>stf(x).n).join(', '))}</b></div><div><span>Bills addressed to</span><b>${ob.billedTo==='client'?'The client':'Revert'}</b></div></div>
   <div class="lbl mt">Invite now on WhatsApp</div><div class="rows">${[...ags.map(a=>[a,agN(a),agOf(a).people[0].n+' · '+agOf(a).people[0].ph]),...(ob.client.trim()&&(ob.cphone||'').trim()?[['client',ob.client,ob.cphone]]:[])].map(r=>`<button type="button" class="rw lk ck" data-a="obinv" data-v="${r[0]}" aria-pressed="${!!ob.inv[r[0]]}"><i class="box">${ic('check')}</i><div class="m"><div class="t1">${esc(r[1])}</div><div class="t2">${esc(r[2])}</div></div></button>`).join('')}</div>
   <div class="note ok">${ic('wa')}Nobody has to be invited today. Agencies receive drawings and MOM points on WhatsApp even if they never open the app.</div>`}
 return `<div class="ob"><div class="obh"><div><div class="lbl">${edit?'Project configuration':ob.pid?'Configure an existing project':'New project'} · step ${s} of 6</div><h2>${esc(ob.name||'New project')}</h2></div><button type="button" class="xb" data-a="obclose" aria-label="Close">${ic('x')}</button></div>
  <ol class="steps">${OBSTEPS.map((n,i)=>`<li class="${i+1===s?'on':i+1<s?'past':''}"><button type="button" data-a="obgo" data-v="${i+1}"><i>${i+1<s?ic('check'):i+1}</i><span>${n}</span></button></li>`).join('')}</ol>
  <div class="obb" data-sc="ob${s}">${body}</div><div class="obf">${s>1?Bt('Back','obgo',s-1,'ghost','back'):'<span></span>'}<span class="obr">${s<6?(edit&&s<=2?Bt('Save changes','obfinish',null,'','check'):'')+Bt(s===5?'Review':'Next','obgo',s+1,'gold'):Bt(edit?'Save changes':'Start project','obfinish',null,'gold','check')}</span></div></div>`}
function obApply(ob){let p=ob.pid?pOf(ob.pid):null;const fresh=!p,was=p&&p.onb;
 if(!p){p={id:++DB.seq.pid,tasks:[],plan:[],ents:[],lines:[],visitNo:0,client:{n:'',contacts:[]}};DB.projects.push(p)}
 Object.assign(p,{name:ob.name,kind:ob.kind,label:ob.label||ob.kind,area:ob.area,address:ob.address,billedTo:ob.billedTo,principal:ob.principal,designers:[...ob.designers],coords:[...ob.coords],onb:true,onbOn:p.onbOn==null?0:p.onbOn});
 p.client.n=ob.client;if(!p.client.contacts.length&&ob.client.trim())p.client.contacts.push({n:ob.client.replace(/^(Mr\.|Mrs\.|Dr\.)\s*/,''),ph:ob.cphone,inv:false});
 const on=obTrades(ob);on.forEach(t=>{const x=ob.tr[t];let pl=planOf(p,t);if(!pl){pl={t,ag:null,people:[],by:null};p.plan.push(pl)}pl.ag=x.ag||null;pl.by=x.ag?null:+x.by;pl.people=x.ag?[0]:[]});
 p.plan=p.plan.filter(pl=>on.includes(pl.t)||p.lines.some(l=>l.t===pl.t));let nl=0,nd=0;
 ob.ents.forEach((e,i)=>{let ent=e.id&&p.ents.find(x=>x.id===e.id);if(!ent){ent={id:'e'+p.id+'_n'+e.u,n:e.n,ty:e.ty};p.ents.push(ent)}else{ent.n=e.n;ent.ty=e.ty}
  on.forEach(t=>{const has=p.lines.find(l=>l.e===ent.id&&l.t===t);if(obTick(ob,e,t)&&!has){p.lines.push({id:'l'+(++DB.seq.lid),e:ent.id,t,ag:null,st:'ns',cause:null,ref:null,note:'',since:null,fin:null,doneOn:null,startOn:null});nl++}
   if(!obTick(ob,e,t)&&has&&has.st==='ns')p.lines.splice(p.lines.indexOf(has),1)})});
 ob.ents.filter(e=>e.task).forEach(e=>{p.tasks=p.tasks.filter(t=>t.n!==e.task)});
 ob.dr.filter(d=>d.on&&!d.exists).forEach(d=>{const no=DB.drawings.filter(x=>x.pid===p.id&&x.code===d.code).length+1;DB.drawings.push({id:'d'+(++DB.seq.did),pid:p.id,code:d.code,no,title:d.n,t:d.t||null,e:null,ds:d.ds,due:+d.due,forClient:!!d.client,needsApproval:!!(d.client&&d.appr),st:'to_draw',revs:[{n:1,st:'draft',note:'',rc:[]}],q:[]});nd++});
 let inv=0;Object.keys(ob.inv).filter(k=>ob.inv[k]).forEach(k=>{if(k==='client'){p.client.contacts[0].inv=true;notify('invite','client:'+p.id,{site:p.name})}else notify('invite',k,{site:p.name});inv++});
 return {p,nl,nd,inv,fresh,was}}
/* a finished site (owner's request, 30 Nov 2026): it leaves the lists and Today; nothing on it changes */
SHEETS.sitedone=(dev,s)=>{const p=pOf(s.id);return {title:'Mark the site completed',sub:p.name,body:`<p>The site leaves Projects, Today and the reminders to agencies. Its rooms, drawings, points and bills stay as they are, and it is found again with the <b>Completed</b> filter on Projects.</p><div class="note">${ic('info')}<span>It can be opened again at any time.</span></div>`,foot:cancelB()+Bt('Mark completed','dositedone',p.id,'gold','check')}};
/* a video, played full width on black (WhatsApp's way) */
SHEETS.vplay=(dev,s)=>({title:s.title||'Video',sub:s.sub||'',wide:true,dark:true,body:`<div class="vpw"><video class="vpv" controls autoplay playsinline ${s.poster?`poster="${esc(s.poster)}"`:''} src="${esc(s.src)}"></video></div>`,foot:Bt(s.back?'Back':'Close','close',null,'ghost')});
/* a photo of the conversation, large */
SHEETS.pmphoto=(dev,s)=>{const x=ptOf(s.pt),m=x&&(x.msgs||[]).find(y=>y.id===s.id);return {title:m?esc(m.byName||''):'Photo',sub:m?(m.on?fd(m.on)+' · ':'')+(m.at||''):'',wide:true,body:m?`<img class="pmbig" alt="" src="${esc(pmUrl(m,'view'))}">${m.text?`<p class="mt">${esc(m.text)}</p>`:''}`:empty('This photo is not there any more.','info'),foot:Bt('Close','close',null,'ghost')}};
/* removing files of a completed site: said plainly before it is done */
SHEETS.storagedel=(dev,s)=>{const fs=(STORE.files[s.pid]||[]).filter(x=>dev.f['st_'+x.id]),size=fs.reduce((n,x)=>n+x.size,0),p=((STORE.sum&&STORE.sum.projects)||[]).find(x=>x.id===s.pid)||{name:''};
 return {title:'Remove '+plural(fs.length,'file'),sub:esc(p.name)+' · frees '+mb(size),body:`<p>The files go for good: they cannot be brought back. The points, messages, drawings and bills they belong to stay, and the project's history records who removed how much.</p><div class="chips ro">${STK.filter(k=>fs.some(x=>x.k===k[0])).map(k=>`<span class="chip">${k[1]} · ${fs.filter(x=>x.k===k[0]).length}</span>`).join('')}</div>`,foot:cancelB()+Bt('Remove','dostoragedel',s.pid,'bad','x')}};


/* ---------- Home › Action required: make or change a card ---------- */
/* the clients a card can be about: each site's client and its contacts → [id, label, site id, name] */
function clientOpts(){const seen=new Set(),out=[];myProjects().forEach(p=>{const c=p.client||{};
 [[c.id,c.n],...(c.contacts||[]).map(x=>[x.id,x.n])].forEach(([id,n])=>{if(id&&n&&!seen.has(String(id))){seen.add(String(id));out.push([id,n+' · '+p.name,p.id,n])}})});return out}
function actLink(k,id){if(k==='project'){const p=pOf(id);return p?{k,id:p.id,pid:p.id,n:p.name}:null}
 if(k==='drawing'){const d=dOf(id);return d?{k,id:d.id,pid:d.pid,n:sheetNo(d)+' '+d.title}:null}
 if(k==='agency'){const a=agOf(id);return a?{k,id:a.id,pid:false,n:a.n}:null}
 if(k==='client'){const o=clientOpts().find(c=>String(c[0])===String(id));return o?{k,id:o[0],pid:o[2],n:o[3]}:null}return null}
function actForm(dev,x,o){o=o||{};const f=dev.f;Object.keys(f).filter(k=>/^ar_/.test(k)).forEach(k=>delete f[k]);
 if(x){Object.assign(f,{ar_t:x.t||'',ar_tx:x.tx||'',ar_to:x.to||UI.user,ar_ty:x.ty||'todo',ar_col:x.col||'',ar_pin:!!x.pin,ar_due:String(x.due),ar_ckn:(x.ck||[]).length});
  (x.ck||[]).forEach((c,i)=>{f['ar_ck_'+i]=c.t;f['ar_ckon_'+i]=!!c.on});if(![0,1,7].includes(x.due)){f.ar_due_c=true;f.ar_due_t=fdmy(x.due)}
  const l=x.link;f.ar_lk=!l?'':['project','drawing','agency','client'].includes(l.k)?l.k:'keep';f.ar_lid=l?String(l.id):''}
 else{Object.assign(f,{ar_t:o.t||'',ar_tx:'',ar_to:UI.user,ar_ty:'todo',ar_col:'',ar_pin:false,ar_due:'0',ar_ckn:o.list?2:0,ar_lk:'',ar_lid:''});if(o.list){f.ar_ck_0='';f.ar_ck_1=''}}}
SHEETS.act=(dev,s)=>{const f=dev.f,x=s.id?actOf(s.id):null,u=UI.user,n=+f.ar_ckn||0,lk=f.ar_lk||'';
 const opts={project:myProjects().map(p=>[p.id,p.name]),drawing:DB.drawings.filter(d=>myPids().includes(d.pid)).map(d=>[d.id,sheetNo(d)+' '+d.title+' · '+(pOf(d.pid)||{name:''}).name]),
  agency:DB.agencies.filter(a=>!a.arch).sort((a,b)=>a.n.localeCompare(b.n)).map(a=>[a.id,agLbl(a)]),client:clientOpts().map(c=>[c[0],c[1]])}[lk];
 const kinds=[['','Nothing',''],['project','A site','folder'],['drawing','A drawing','dwg'],['agency','An agency','users'],['client','A client','user']];
 if(x&&x.link&&lk==='keep')kinds.push(['keep',x.link.n,LKI[x.link.k]||'link']);
 const tys=[['todo','To-do','check'],['call','Call','phone'],['meet','Meeting','users'],['mail','E-mail','send']];if(x&&!ATY[x.ty]||x&&x.ty==='doc')tys.push([x.ty,actTy(x),actIc(x)]);
 const people=[[u,'Me · '+(me().full||me().n)],...DB.staff.filter(p=>p.id!==u).map(p=>[p.id,p.full||p.n])];
 const given=x&&x.by&&x.by!==u?(stf(x.by).id?stf(x.by).full||stf(x.by).n:x.byn):'';
 const url=x&&x.link&&x.link.url;
 return {title:x?'Edit card':'New card',sub:x?(given?'Given by '+given:'Yours')+(x.at!=null&&x.at<0?' · '+fd(x.at):'')+(x.to!==u?' · for '+(stf(x.to).id?stf(x.to).n:x.ton):''):'Like a note: a title, a few lines, a list. Only you and the person it is for see it.',
 body:`<div class="kfm ${f.ar_col?'k-'+f.ar_col:''}">${fin(dev,'ar_t','Title')}${fta(dev,'ar_tx','Take a note…',3)}
   <div class="ckl">${Array.from({length:n},(_,i)=>`<div class="ckrow"><button type="button" class="kc-cb" data-a="tog" data-v="ar_ckon_${i}" aria-pressed="${!!f['ar_ckon_'+i]}" aria-label="Tick"><i class="box">${ic('check')}</i></button>${fin(dev,'ar_ck_'+i,'List item')}<button type="button" class="ib sm" data-a="arckdel" data-v="${i}" aria-label="Remove the line">${ic('x')}</button></div>`).join('')}
    <button type="button" class="btn sm ghost" data-a="arckadd">${ic('plus')}<span>${n?'Add a line':'Add a checklist'}</span></button></div></div>
  ${fld('When',dueChips(dev,'ar_due',[[0,'Today'],[1,'Tomorrow'],[7,'In a week']],'scroll'))}
  ${fld('For',fsel(dev,'ar_to',people),'Someone else gets a notification on their phone at once, and again on the morning it is due.')}
  ${fld('Kind',chips(dev,'ar_ty',tys,'scroll'))}
  ${fld('About (optional)',chips(dev,'ar_lk',kinds,'scroll')+(opts?(opts.length?fsel(dev,'ar_lid',opts,'Choose'):`<p class="mu f12">Nothing to choose here.</p>`):''),url?'In the back office: '+url:'The card opens it, and the back office shows the activity on it.')}
  <div class="fld"><label>Colour</label><div class="kpal">${['',...ACOL].map(c=>`<button type="button" class="kdot ${c?'k-'+c:'k-none'}" data-a="set" data-v="ar_col=${c}" aria-pressed="${(f.ar_col||'')===c}" aria-label="${c||'No colour'}" title="${c||'No colour'}"></button>`).join('')}</div></div>
  <div class="sw-rows"><button type="button" class="sw-row" data-a="tog" data-v="ar_pin" aria-pressed="${!!f.ar_pin}"><i class="switch"></i><div><b>Pin to the top</b><small>only on your own board</small></div></button></div>
  ${url&&!dev.phone?`<p class="mu f12 klink">${ic('link')}<a href="${esc(url)}" target="_blank" rel="noopener" class="mono">${esc(url)}</a></p>`:''}`,
 foot:(x?`<button type="button" class="btn ghost bad" data-a="actdel" data-v="${esc(x.id)}">${ic('x')}<span>${f.ar_del?'Delete for good?':'Delete'}</span></button>`:'')+cancelB()
  +Bt(x?'Save':'Add','actsave',x?x.id:'','gold','check')}};
/* a card as it reads: the checklist ticks here; Edit only for the one who made it; Done for both */
SHEETS.actv=(dev,s)=>{const x=actOf(s.id),u=UI.user,party=x&&(x.to===u||x.by===u);if(!x)return {title:'Action required',body:`<div class="card">${empty('That card is not there any more.')}</div>`,foot:cancelB()};
 const ck=x.ck||[],late=!x.done&&x.due<0,url=x.link&&x.link.url;
 const when=x.done?`<span class="c-ok">${ic('check')} done${x.doneOn!=null?' '+esc(dueW(x.doneOn)):''}</span>`:`<span class="${dueCls(x.due)}"><b>${late?'late · ':''}${esc(dueW(x.due))}</b> · ${esc(fd(x.due))}</span>`;
 return {title:actTy(x)+(x.done?' · done':''),sub:x.by===u?(x.to===u?'Yours':'You gave it'):party?'Given by '+actName(x.by,x.byn):(x.to===x.by?actName(x.to,x.ton)+"'s own":actName(x.by,x.byn)+' → '+actName(x.to,x.ton)),
 body:`<div class="kfm kview ${x.col?'k-'+x.col:''}">${x.t?`<h3>${esc(x.t)}</h3>`:''}${x.tx?`<p class="kc-tx">${esc(x.tx)}</p>`:''}
   ${ck.length?`<ul class="kc-ck">${ck.map((c,i)=>`<li>${party?`<button type="button" class="kc-cb" data-a="actck" data-v="${esc(x.id)}|${i}" aria-pressed="${!!c.on}" aria-label="${c.on?'Untick':'Tick'}: ${esc(c.t)}"><i class="box">${ic('check')}</i></button>`:`<span class="kc-cb" aria-pressed="${!!c.on}"><i class="box">${ic('check')}</i></span>`}<span class="${c.on?'on':''}">${esc(c.t)}</span></li>`).join('')}</ul>`:''}</div>
  <dl class="kfacts"><dt>${x.done?'Was due':'When'}</dt><dd>${x.done?esc(dueW(x.due))+' · '+esc(fd(x.due)):when}</dd>${x.done&&x.doneOn!=null?`<dt>Done</dt><dd class="c-ok">${ic('check')} ${esc(actWhen(x.doneOn,x.doneT))}${x.doneOn<-1?' · '+esc(fd(x.doneOn)):''}</dd>`:''}${x.at!=null?`<dt>Made</dt><dd>${esc(actWhen(x.at,x.atT))}${x.at<-1?' · '+esc(fd(x.at)):''}</dd>`:''}<dt>For</dt><dd>${x.to===u?'Me':esc(actName(x.to,x.ton))}</dd><dt>Given by</dt><dd>${x.by===u?'Me':esc(actName(x.by,x.byn))}</dd>
   ${x.link?`<dt>About</dt><dd><button type="button" class="kc-lk" data-a="actlink" data-v="${esc(x.id)}">${ic(LKI[x.link.k]||'link')}<span>${esc(x.link.n)}</span></button></dd>`:''}</dl>
  ${x.done&&x.fb?`<div class="note ok">${ic('check')}<span>${esc(x.fb)}</span></div>`:''}
  ${!party?`<p class="mu f12">You see this card because you see every project. Only ${esc(actName(x.by,x.byn))}${x.to!==x.by?' and '+esc(actName(x.to,x.ton)):''} work on it.</p>`:!x.ed&&!x.done?`<p class="mu f12">Only ${esc(actName(x.by,x.byn))}, who made this card, can change it. You can ${ck.length?'tick the list and ':''}mark it done.</p>`:''}
  ${url&&!dev.phone?`<p class="mu f12 klink">${ic('link')}<a href="${esc(url)}" target="_blank" rel="noopener" class="mono">${esc(url)}</a></p>`:''}`,
 foot:(x.ed&&!x.done?Bt('Edit','actedit',x.id,'ghost','edit'):'')+Bt('Close','close',null,'ghost')+(!party?'':x.done?Bt('Open again','actreopen',x.id,'','refresh'):Bt('Done','actdone',x.id,'gold','check'))}};
/* Done, with a note; or Done & reschedule: the same card again on the new day (the back office's "Done & Schedule Next") */
SHEETS.actd=(dev,s)=>{const x=actOf(s.id);if(!x)return {title:'Done',body:`<div class="card">${empty('That card is not there any more.')}</div>`,foot:cancelB()};
 return {title:'Mark done',sub:x.t||actTy(x),
 body:`${fld('Note (optional)',fta(dev,'ad_fb','What was done, e.g. Sent the layout on WhatsApp',3),x.link?'It is also written on '+x.link.n+'.':'')}
  ${fld('Reschedule to',dueChips(dev,'ad_nx',[[1,'Tomorrow'],[2,'In 2 days'],[7,'In a week']],'scroll'),'For Done & reschedule only: this one is marked done and the same card comes back on that day, for '+(x.to===UI.user?'you':actName(x.to,x.ton))+'.')}`,
 foot:(dev.phone?'':cancelB())+Bt('Done & reschedule','actfinnx',x.id,'','refresh')+Bt('Done','actfin',x.id,'gold','check')}};
