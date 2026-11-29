import base64
from datetime import timedelta

from odoo.exceptions import AccessError, UserError
from odoo.tests import tagged

from odoo.addons.rvt_mom.tests.common import PNG

from .common import ApiCase

TOUR = """
(async () => {
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const q = s => document.querySelector(s);
    const click = (el, what) => { if (!el) throw new Error('nothing to click: ' + what); el.dispatchEvent(new MouseEvent('click', {bubbles: true})); };
    const type = (id, value) => { const el = document.getElementById(id); if (!el) throw new Error('no input ' + id); el.value = value; el.dispatchEvent(new Event('input', {bubbles: true})); };
    const until = async (test, what) => { for (let i = 0; i < 150; i++) { if (test()) return; await sleep(100); } throw new Error('timed out: ' + what); };
    const synced = () => until(() => !document.documentElement.dataset.sync, 'the change to reach the server');
    try {
        click(q('[data-a="nav"][data-v="projects"]'), 'projects'); await sleep(300);
        click(q('[data-a="proj"][data-v="__PID__"]'), 'the project'); await sleep(300);
        // a work line: waiting, at a phase of its trade
        click(q('[data-a="ui"][data-v="ptab=work"]'), 'work tab'); await sleep(300);
        click([...document.querySelectorAll('[data-a="room"]')].find(e => /KITCHEN/i.test(e.textContent)), 'the kitchen'); await sleep(300);
        click(q('.ovl [data-a="cell"][data-v="__PID__|l__LID__"]'), 'the kitchen electrical line'); await sleep(300);
        click(q('.ovl [data-a="set"][data-v="c_st=wait"]'), 'waiting'); await sleep(200);
        if (document.querySelectorAll('.ovl .stg').length !== 4) throw new Error('the four stages of electrical work are not listed');
        click(q('.ovl [data-a="stagepick"][data-v="__PHASE__"]'), 'the wiring stage'); await sleep(200);
        if (!/Jari work done/.test(q('.ovl .stg-help').textContent)) throw new Error('the stage before the one chosen is not shown as done');
        if (!q('.ovl .stg.done') || !q('.ovl .stg.wait.cur')) throw new Error('the stages do not show done and waiting');
        click(q('.ovl [data-a="set"][data-v="c_cause=material"]'), 'material'); await sleep(200);
        type('desk_c_note', 'Wires to come');
        click(q('.ovl [data-a="savecell"]'), 'save'); await synced(); await sleep(300);
        // the point: a line in its conversation
        click(q('[data-a="ui"][data-v="ptab=mom"]'), 'MOM tab'); await sleep(300);
        click(q('[data-a="ptview"][data-v="pt__PTID__"]'), 'the point'); await sleep(300);
        if (!q('.ovl .pmc')) throw new Error('no conversation on the point');
        if (!q('.ovl [data-a="voicestart"]')) throw new Error('no voice note button');
        type('desk_pm_text', 'Tour message on the point');
        click(q('.ovl [data-a="pmsend"]'), 'send'); await synced(); await sleep(400);
        if (!/Tour message on the point/.test(q('.ovl .pml').textContent)) throw new Error('the message is not in the conversation');
        click(q('.ovl [data-a="close"]'), 'close'); await sleep(200);
        // the site is finished: it leaves the list and is under Completed
        click(q('.prjh [data-a="sitedone"]'), 'mark completed'); await sleep(200);
        click(q('.ovl [data-a="dositedone"]'), 'confirm'); await synced(); await sleep(300);
        if (q('.sl [data-a="proj"][data-v="__PID__"]')) throw new Error('a completed site is still in the list');
        click(q('[data-a="ui"][data-v="pfilt=done"]'), 'completed filter'); await sleep(300);
        if (!q('.sl [data-a="proj"][data-v="__PID__"]')) throw new Error('the completed site is not under Completed');
        console.log('test successful');
    } catch (e) {
        console.error('round tour: ' + e.message);
    }
})();
"""

VOICE = base64.b64encode(b"\x1aE\xdf\xa3" + b"opus-voice-note" * 40).decode()


@tagged("post_install", "-at_install")
class TestSiteRound(ApiCase):
    """The owner's round of 30 Nov 2026: rooms and trades that were one are two, the phases of a trade's work,
    a conversation on each point (text, photo, voice note), points that remind their agency, completed sites."""

    def setUp(self):
        super().setUp()
        self.Desk = self.env["rvt.desk"]
        self.pt = self.add("Fix the kitchen switch board", partner=self.ag_elec, due=3, entity_id=self.kitchen.id)

    def op(self, user, name, args):
        return self.Desk.with_user(user).op(name, args)

    def test_rooms_and_trades_are_split(self):
        Type = self.env["rvt.entity.type"]
        names = set(Type.search([]).mapped("name"))
        self.assertTrue({"Balcony", "Wash area", "Passage", "Foyer", "Garden", "Backyard"} <= names)
        self.assertFalse(names & {"Balcony / wash area", "Passage / foyer", "Garden / backyard"})
        trades = {t.code: t for t in self.env["rvt.trade"].search([])}
        self.assertEqual(trades["alu"].name, "Aluminium")
        self.assertEqual([trades[c].name for c in ("glass", "bnet", "hk", "pest")], ["Glass", "Bird net", "Housekeeping", "Pest control"])
        whole = self.env.ref("rvt_base.entity_type_whole_site")
        self.assertTrue({"hk", "pest"} <= set(whole.trade_ids.mapped("code")))
        self.assertIn("bnet", self.env.ref("rvt_base.entity_type_balcony").trade_ids.mapped("code"))
        two_bhk = [l.entity_type_id.name for l in self.env.ref("rvt_base.preset_2bhk").line_ids]
        self.assertIn("Balcony", two_bhk)
        self.assertIn("Wash area", two_bhk)
        masters = self.Desk.with_user(self.coordinator).snapshot()["masters"]
        self.assertEqual([p["n"] for p in masters["phases"]["elec"]], ["Jari work", "Wiring", "Light fitting", "Switch board fitting"])

    def test_a_line_names_its_phase(self):
        line = self.line(self.project, "Kitchen", "elec")
        wiring = self.env.ref("rvt_base.phase_elec_wiring")
        self.op(self.coordinator, "set_line", {"line": "l%s" % line.id, "state": "wait", "cause": "material",
                                               "note": "Wires to come", "phase": wiring.id})
        self.assertEqual((line.rvt_work_state, line.rvt_phase_id), ("waiting", wiring))
        row = next(l for p in self.Desk.with_user(self.coordinator).snapshot()["projects"] if p["id"] == self.project.id
                   for l in p["lines"] if l["id"] == "l%s" % line.id)
        self.assertEqual(row["ph"], wiring.id)
        # a phase of another trade is refused; leaving the phase out keeps it
        civil = self.line(self.project, "Kitchen", "civ")
        with self.assertRaises(UserError):
            self.op(self.coordinator, "set_line", {"line": "l%s" % civil.id, "state": "work", "phase": wiring.id})
        self.op(self.coordinator, "set_line", {"line": "l%s" % line.id, "state": "work"})
        self.assertEqual(line.rvt_phase_id, wiring)
        # Setup > Trades: phases added once, offered on every line of the trade; only with the Setup tick
        added = self.op(self.owner, "add_phase", {"trade": "carp", "name": "Carcass"})
        self.assertEqual(self.env["rvt.trade.phase"].browse(added["id"]).trade_id.code, "carp")
        with self.assertRaises(AccessError):
            self.op(self.designer, "add_phase", {"trade": "carp", "name": "Shutters"})
        self.op(self.owner, "del_phase", {"phase": wiring.id})
        self.assertNotIn("Wiring", [p["n"] for p in self.Desk.with_user(self.owner).snapshot()["masters"]["phases"]["elec"]])
        self.assertEqual(line.rvt_phase_id, wiring, "a line at a phase taken off the list keeps it")

    def test_a_conversation_on_a_point(self):
        point = self.pt
        self.op(self.coordinator, "point_say", {"point": "pt%s" % point.id, "text": "Which board, the one near the hob?"})
        self.op(self.coordinator, "point_say", {"point": "pt%s" % point.id, "kind": "photo", "file": PNG, "text": "This one"})
        token = self.otp(self.elec_phone)["access_token"]
        said = self.post("/agency/points/%s/say" % point.id, {"text": "Yes, I will fix it tomorrow."}, token)
        self.assertEqual(said.status_code, 200, said.text)
        voice = self.post("/agency/points/%s/say" % point.id, {"kind": "voice", "file": VOICE, "mime": "audio/webm;codecs=opus", "secs": 6}, token)
        self.assertEqual(voice.status_code, 200, voice.text)
        msgs = point.message_ids
        self.assertEqual(msgs.mapped("kind"), ["text", "photo", "text", "voice"])
        self.assertEqual((msgs[1].mimetype, msgs[3].mimetype, msgs[3].seconds), ("image/png", "audio/webm", 6))
        self.assertEqual(msgs[2].partner_id.name, "Jaybhai Solanki")
        # both screens read the conversation, each message with who wrote it
        row = next(p for p in self.Desk.with_user(self.coordinator).snapshot()["points"] if p["id"] == "pt%s" % point.id)
        self.assertEqual([m["by"] for m in row["msgs"]], ["s%s" % self.coordinator.id] * 2 + ["a%s" % self.ag_elec.id] * 2)
        agency_row = next(p for p in self.get("/agency/snapshot", token).json()["points"] if p["id"] == "pt%s" % point.id)
        self.assertEqual([m["k"] for m in agency_row["msgs"]], ["text", "photo", "text", "voice"])
        heard = self.get("/files/pmsg/%s" % msgs[3].id, token)
        self.assertEqual((heard.status_code, heard.headers["Content-Type"]), (200, "audio/webm"))
        self.assertEqual(self.get("/files/pmsg/%s?size=thumb" % msgs[1].id, token).status_code, 200)
        self.authenticate(self.coordinator.login, "revert-test-pw-1")
        self.assertEqual(self.url_open("/rvt/desk/pmsg/%s/file" % msgs[3].id).status_code, 200)
        # another agency neither writes on it nor hears it
        other = self.otp(self.carp_phone)["access_token"]
        self.assertNotEqual(self.post("/agency/points/%s/say" % point.id, {"text": "Hello"}, other).status_code, 200)
        self.assertIn(self.get("/files/pmsg/%s" % msgs[3].id, other).status_code, (403, 404))
        # each side is told: the agency of the office's lines, the office of the agency's
        Log = self.env["rvt.notify.log"]
        self.assertEqual(Log.search_count([("event", "=", "point_msg"), ("res_id", "=", point.id), ("partner_id", "!=", False)]), 2)
        self.assertTrue(Log.search_count([("event", "=", "point_msg"), ("res_id", "=", point.id), ("user_id", "=", self.coordinator.id)]))
        # nothing empty, and a voice note is a sound
        with self.assertRaises(UserError):
            self.op(self.coordinator, "point_say", {"point": "pt%s" % point.id, "text": "  "})
        with self.assertRaises(UserError):
            self.op(self.coordinator, "point_say", {"point": "pt%s" % point.id, "kind": "voice", "file": PNG, "mime": "image/png"})

    def test_points_remind_their_agency_until_done(self):
        Log = self.env["rvt.notify.log"]
        count = lambda: Log.search_count([("event", "=", "point_due"), ("res_id", "=", self.pt.id)])
        Point = self.env["rvt.point"]
        self.env["ir.config_parameter"].sudo().set_int("rvt.point_remind_days", 2)
        Point._rvt_cron_remind_due()
        self.assertEqual(count(), 0, "raised today: the agency has it already")
        self.pt.sudo().raised_on = self.pt.raised_on - timedelta(days=2)
        Point._rvt_cron_remind_due()
        self.assertEqual(count(), 1)
        self.assertEqual(self.pt.reminded_on, self.today)
        self.assertIn("Fix the kitchen switch board", Log.search([("event", "=", "point_due"), ("res_id", "=", self.pt.id)]).text)
        Point._rvt_cron_remind_due()
        self.assertEqual(count(), 1, "once a day at most")
        self.pt.sudo().reminded_on = self.today - timedelta(days=1)
        Point._rvt_cron_remind_due()
        self.assertEqual(count(), 1, "not before the interval")
        self.pt.sudo().due_date = self.today
        Point._rvt_cron_remind_due()
        self.assertEqual(count(), 2, "and always on its last day")
        # marked done by the agency: no more
        self.pt.sudo().write({"review_state": "to_check", "reminded_on": False})
        Point._rvt_cron_remind_due()
        self.assertEqual(count(), 2)
        # a completed site, or the interval at 0, reminds nobody
        self.pt.sudo().review_state = False
        self.project.sudo().rvt_completed = True
        Point._rvt_cron_remind_due()
        self.assertEqual(count(), 2)
        self.project.sudo().rvt_completed = False
        self.env["ir.config_parameter"].sudo().set_int("rvt.point_remind_days", 0)
        Point._rvt_cron_remind_due()
        self.assertEqual(count(), 2)
        self.op(self.owner, "limit", {"key": "remind", "value": 3})
        self.assertEqual(self.Desk.with_user(self.owner).snapshot()["set"]["lim"]["remind"], 3)

    def test_a_completed_site_leaves_the_lists(self):
        with self.assertRaises(AccessError, msg="a designer does not set projects up, nor finish them"):
            self.op(self.designer, "complete", {"project": self.project.id})
        self.op(self.principal, "complete", {"project": self.project.id})
        self.assertTrue(self.project.rvt_completed)
        self.assertEqual((self.project.rvt_completed_on, self.project.rvt_completed_by_id), (self.today, self.principal))
        snap = self.Desk.with_user(self.coordinator).snapshot()
        row = next(p for p in snap["projects"] if p["id"] == self.project.id)
        self.assertTrue(row["done"])
        self.assertFalse([i for i in snap["today"] if i["pid"] == self.project.id], "nothing of a completed site in Today")
        self.assertTrue(self.pt.exists() and self.pt.state == "open", "nothing on it is changed")
        self.op(self.principal, "complete", {"project": self.project.id, "on": False})
        self.assertFalse(self.project.rvt_completed)

    def test_the_desk_walks_it(self):
        """In the browser: a line waiting at a phase, a message on a point, a site marked completed."""
        line = self.line(self.project, "Kitchen", "elec")
        wiring = self.env.ref("rvt_base.phase_elec_wiring")
        self.coordinator.password = self.coordinator.login
        code = TOUR.replace("__PID__", str(self.project.id)).replace("__LID__", str(line.id)).replace(
            "__PTID__", str(self.pt.id)).replace("__PHASE__", str(wiring.id))
        self.browser_js("/rvt/desk", code, ready="!!document.querySelector('.gnav')", login=self.coordinator.login, timeout=120)
        self.assertEqual((line.rvt_work_state, line.rvt_phase_id, line.rvt_wait_note), ("waiting", wiring, "Wires to come"))
        self.assertEqual(self.pt.message_ids.mapped("text"), ["Tour message on the point"])
        self.assertTrue(self.project.rvt_completed)
