"""Home › Action required (owner's request, 4 Dec 2026): cards like Google Keep's, made of the standard activities.

Each card IS a standard activity (To-Do, Call, Meeting or E-mail): due date, the person it is for, done with an optional
note, done ones kept and can be opened again, exactly as the back office does it, and it shows there too. A person sees
the cards given to them and the cards they gave someone; those who see every project (the access "See every
project") also see everyone's, to follow one person's whole log. A card may be about something (a site, a drawing, an agency,
a client): the activity is then attached to that record (in the back office at e.g. /odoo/contacts/12), its "done"
note is written on the record, and the card opens it. The checklist of a card is kept in the activity's note as the
editor's own checklist, so the back office shows and ticks the same lines. The person a card is given to gets a push
on their phone at once, and another on the morning it is due (no e-mail: the push is the message).

Only activities made here are cards (rvt_card): the MOM of the earlier way and every other activity of the back office
(owner, 4 Dec 2026: "keep the MOM flow as it is, where it was") never show here and are never changed from here."""
from datetime import timedelta, timezone

from lxml import html as lxml_html
from markupsafe import Markup, escape

from odoo import api, fields, models
from odoo.exceptions import AccessError, UserError
from odoo.tools import html2plaintext, is_html_empty, plaintext2html

from .rvt_desk import _num

# Keep's soft colours, named; the screens hold the shades for the light and the dark theme
COLOURS = ("sand", "sage", "sky", "rose", "lilac", "mint", "lemon", "clay")
TYPES = {
    "todo": "mail.mail_activity_data_todo", "call": "mail.mail_activity_data_call",
    "meet": "mail.mail_activity_data_meeting", "mail": "mail.mail_activity_data_email",
    "doc": "mail.mail_activity_data_upload_document",
}
DONE_DAYS = 365  # done cards stay in "Done" and the log this long
# the push tells the person; the back office's own "assigned to you" e-mail would say it twice
QUIET = {"mail_activity_quick_update": True}
CHECKLIST = 'contains(concat(" ", normalize-space(@class), " "), " o_checklist ")'


def split_note(note):
    """An activity's note -> (its text, its checklist as [{"t", "on"}])."""
    if not note or is_html_empty(note):
        return "", []
    root = lxml_html.fragment_fromstring(str(note), create_parent="div")
    checks = []
    for ul in root.xpath(".//ul[%s][not(ancestor::ul[%s])]" % (CHECKLIST, CHECKLIST)):
        for li in ul.xpath("./li"):
            text = " ".join(li.text_content().split())
            if text:
                checks.append({"t": text, "on": "o_checked" in (li.get("class") or "").split()})
        parent = ul.getparent()
        if ul.tail and ul.tail.strip():
            prev = ul.getprevious()
            if prev is not None:
                prev.tail = (prev.tail or "") + ul.tail
            else:
                parent.text = (parent.text or "") + ul.tail
        parent.remove(ul)
    text = html2plaintext(lxml_html.tostring(root, encoding="unicode")).strip()
    return text, checks


def join_note(text, checks):
    """The note the back office shows: the text, then the checklist as its editor makes one."""
    parts = []
    if (text or "").strip():
        parts.append(plaintext2html(text.strip()))
    if checks:
        items = Markup("").join(
            Markup('<li id="checkId-%s" class="%s">%s</li>') % (i + 1, "o_checked" if c["on"] else "", c["t"])
            for i, c in enumerate(checks))
        parts.append(Markup('<ul class="o_checklist">%s</ul>') % items)
    return Markup("").join(parts) if parts else False


class RvtDesk(models.AbstractModel):
    _inherit = "rvt.desk"

    # ---- reading -------------------------------------------------------------------------------
    def _snapshot_extra(self, data, projects, off, today):
        super()._snapshot_extra(data, projects, off, today)
        data["acts"] = self._acts(off, today)

    @api.model
    def _act_types(self):
        """{activity type id: the screens' key}."""
        out = {}
        for key, xmlid in TYPES.items():
            kind = self.env.ref(xmlid, raise_if_not_found=False)
            if kind:
                out[kind.id] = key
        return out

    @api.model
    def _act_all(self):
        """Sees everyone's cards: the access "See every project" (owner and principal), never a store reviewer."""
        return not self._is_reviewer() and "allprojects" in self.env.user.rvt_access()

    @api.model
    def _act_domain(self):
        """The cards a person sees: given to them, or given by them (everyone's, for those who see every project).
        Only cards made in Action required: no MOM, no other activity of the back office."""
        uid = self.env.uid
        if self._act_all():
            return [("rvt_card", "=", True), ("user_id", "!=", False)]
        return [("rvt_card", "=", True), "|", ("user_id", "=", uid), "&", ("create_uid", "=", uid), ("user_id", "!=", False)]

    @api.model
    def _acts(self, off, today):
        Activity = self.env["mail.activity"].sudo().with_context(active_test=False)
        domain = self._act_domain()
        cards = Activity.search(domain + [("active", "=", True)], order="date_deadline, id", limit=500)
        cards |= Activity.search(domain + [("active", "=", False), ("date_done", ">=", today - timedelta(days=DONE_DAYS))],
                                 order="date_done desc, id desc", limit=300)
        types, zone = self._act_types(), self.env["rvt.config"]._zone()
        made = lambda act: act.create_date.replace(tzinfo=timezone.utc).astimezone(zone).date() if act.create_date else today
        return [self._act_row(act, off, types, made) for act in cards]

    def _act_row(self, act, off, types, made):
        text, checks = split_note(act.note)
        uid = self.env.uid
        return {
            "id": "ac%s" % act.id,
            "t": act.summary or "", "tx": text, "ck": checks,
            "ty": types.get(act.activity_type_id.id, "other"), "tyn": act.activity_type_id.name or "",
            "due": off(act.date_deadline),
            "to": "s%s" % act.user_id.id if act.user_id else "", "ton": act.user_id.name or "",
            "by": "s%s" % act.create_uid.id if act.create_uid else "", "byn": act.create_uid.name or "",
            "at": off(made(act)),
            "col": act.rvt_colour if act.rvt_colour in COLOURS else "",
            "pin": uid in act.rvt_pin_ids.ids,
            "done": not act.active, "doneOn": off(act.date_done) if act.date_done else None, "fb": act.feedback or "",
            # the time it was made, and the time it was done (4 Dec 2026: "the time on every card, for accuracy")
            "atT": self._clock(act.create_date) if act.create_date else "",
            "doneT": self._clock(act.rvt_done_at) if act.rvt_done_at and not act.active else "",
            "link": self._act_link(act),
            "ed": act.create_uid.id == uid,
        }

    def _act_link(self, act):
        """What the card is about: the screens open it; the back office address is shown as the activity has it."""
        if not act.res_model or not act.res_id or act.res_model not in self.env:
            return None
        rec = self.env[act.res_model].sudo().browse(act.res_id).exists()
        if not rec:
            return None
        kind, ref, pid = "other", rec.id, False
        if act.res_model == "project.project":
            kind, pid = "project", rec.id
        elif act.res_model == "rvt.drawing":
            kind, ref, pid = "drawing", "d%s" % rec.id, rec.project_id.id
        elif act.res_model == "project.task":
            kind, pid = "task", rec.project_id.id
        elif act.res_model == "res.partner":
            firm = rec if rec.rvt_is_agency else rec.parent_id if rec.parent_id.rvt_is_agency else False
            if firm:
                kind, ref = "agency", "a%s" % firm.id
            else:
                project = self.env["project.project"].sudo().search(
                    ["|", ("rvt_client_id", "=", rec.id), ("rvt_client_contact_ids", "in", rec.ids)], limit=1)
                kind, pid = ("client", project.id) if project else ("contact", False)
        path = {"res.partner": "contacts", "project.project": "project", "crm.lead": "crm"}.get(act.res_model, act.res_model)
        return {"k": kind, "id": ref, "pid": pid or False, "n": act.res_name or rec.display_name or "",
                "url": "%s/%s/%s" % (self._web_prefix(), path, rec.id)}

    # ---- the buttons ---------------------------------------------------------------------------
    def _card(self, ref, edit=False, see=False):
        """A card the person may work on: given to them, or given by them. edit: what it says, its date, for whom, its
        colour, deleting it: only the one who made it (4 Dec 2026). Done, done & reschedule and the checklist ticks:
        both. see: the pin, one's own, on any card one sees. Never an activity not made here."""
        act = self.env["mail.activity"].sudo().with_context(active_test=False).browse(_num(ref)).exists()
        if not act or not act.rvt_card:
            raise UserError(self.env._("That card is not there any more. Reload the page."))
        if see:
            if not act.filtered_domain(self._act_domain()):
                raise AccessError(self.env._("That card is not yours to see."))
        elif edit:
            if self.env.uid != act.create_uid.id:
                raise AccessError(self.env._("Only %s, who made this card, can change it.", act.create_uid.name or ""))
        elif self.env.uid not in (act.user_id.id, act.create_uid.id) and not self.env.user.has_group("base.group_system"):
            raise AccessError(self.env._("Only the person a card is for, or the one who gave it, can change it."))
        return act

    def _act_person(self, ref):
        """Who a card can be given to: anyone of the staff (a store reviewer: only themselves)."""
        user = self.env.user
        wanted = _num(ref) or user.id
        if wanted == user.id:
            return user
        people = self.env["res.users"] if self._is_reviewer() else self._staff_users()
        person = people.filtered(lambda u: u.id == wanted)
        if not person:
            raise UserError(self.env._("Choose someone of the staff."))
        return person

    def _act_target(self, link):
        """The record a card is about, checked against what the person may see: (model, id) or (False, False)."""
        if not link or not link.get("k") or not link.get("id"):
            return False, False
        kind, rid = link["k"], _num(link["id"])
        Project = self.env["project.project"]
        visible = lambda projects: self._visible_projects(projects.sudo().exists())
        if kind == "project":
            project = visible(Project.browse(rid))
            if project:
                return "project.project", project.id
        elif kind == "drawing":
            drawing = self.env["rvt.drawing"].sudo().browse(rid).exists()
            if drawing and visible(drawing.project_id):
                return "rvt.drawing", drawing.id
        elif kind == "agency":
            agency = self.env["res.partner"].sudo().browse(rid).exists()
            if agency and agency.rvt_is_agency and agency.active:
                if not self._is_reviewer() or agency in self.env["rvt.project.trade"].sudo().search(
                        [("project_id", "in", visible(Project.search([])).ids)]).agency_id:
                    return "res.partner", agency.id
        elif kind == "client":
            contact = self.env["res.partner"].sudo().browse(rid).exists()
            if contact and visible(Project.sudo().search(
                    ["|", ("rvt_client_id", "=", contact.id), ("rvt_client_contact_ids", "in", contact.ids)])):
                return "res.partner", contact.id
        raise UserError(self.env._("That is not there any more, or is not yours to see. Choose again."))

    def _op_act_save(self, a):
        """Make a card, or change one: what, the checklist, the date, for whom, about what, its kind and colour."""
        title = " ".join((a.get("t") or "").split())[:200]
        text = (a.get("tx") or "").strip()
        checks = [{"t": " ".join(str(c.get("t") or "").split())[:300], "on": bool(c.get("on"))}
                  for c in (a.get("ck") or []) if str(c.get("t") or "").strip()]
        if not (title or text or checks):
            raise UserError(self.env._("Write what needs doing."))
        today = self.env["rvt.config"].today()
        try:
            offset = int(a.get("due") or 0)
        except (TypeError, ValueError):
            offset = 0
        person = self._act_person(a.get("to"))
        Activity = self.env["mail.activity"].sudo().with_context(QUIET)
        ref = str(a.get("id") or "")
        act = self._card(ref, edit=True) if ref.startswith("ac") and ref[2:].isdigit() else Activity
        # a kind the screens do not offer (made in the back office) stays as it is
        kind = self.env.ref(TYPES[a["ty"]], raise_if_not_found=False) if a.get("ty") in TYPES else False
        kind = kind or act.activity_type_id or self.env.ref(TYPES["todo"])
        # what it is about: unchanged when the screens send back what the card already had
        link, now = a.get("link") or None, self._act_link(act) if act else None
        if link and now and (link.get("k"), str(link.get("id"))) == (now["k"], str(now["id"])):
            model, res_id = act.res_model, act.res_id
        else:
            model, res_id = self._act_target(link)
        vals = {
            "summary": title, "note": join_note(text, checks), "date_deadline": today + timedelta(days=max(-3650, min(3650, offset))),
            "user_id": person.id, "activity_type_id": kind.id,
            "rvt_colour": a.get("col") if a.get("col") in COLOURS else False,
            "res_model_id": self.env["ir.model"]._get_id(model) if model else False, "res_id": res_id or False,
        }
        if not act:
            vals["rvt_card"] = True
        given = person != self.env.user and (not act or act.user_id != person)
        if act:
            act.with_context(QUIET).write(vals)
        else:
            act = Activity.create(vals)
            if a.get("pin"):
                act.rvt_pin_ids = [(4, self.env.uid)]
        if given:
            self._act_push(act, "act_given")
        return {"id": "ac%s" % act.id}

    def _op_act_done(self, a):
        """Done, with an optional note: as the back office's "Mark done" (the note goes on the record it is about).
        With nx, days from today ("Done & reschedule", the back office's "Done & Schedule Next"): the same card again on
        that day, for the same person and given by the same one, so it stays theirs to change."""
        act = self._card(a.get("id"))
        nxt = a.get("nx")
        if nxt is not None and nxt != "":
            try:
                nxt = max(-3650, min(3650, int(nxt)))
            except (TypeError, ValueError):
                raise UserError(self.env._("Choose the day it comes back.")) from None
        else:
            nxt = None
        if not act.active:
            return {"id": "ac%s" % act.id}
        again = None
        if nxt is not None:
            again = {
                "summary": act.summary, "note": act.note, "activity_type_id": act.activity_type_id.id,
                "user_id": act.user_id.id, "res_model_id": act.res_model_id.id, "res_id": act.res_id,
                "date_deadline": self.env["rvt.config"].today() + timedelta(days=nxt),
                "rvt_colour": act.rvt_colour, "rvt_pin_ids": [(6, 0, act.rvt_pin_ids.ids)], "rvt_card": True,
            }
            giver = act.create_uid if act.create_uid.active else self.env.user
        act.action_feedback(feedback=(a.get("fb") or "").strip() or False)
        if again is None:
            return {"id": "ac%s" % act.id}
        new = self.env["mail.activity"].with_user(giver).sudo().with_context(QUIET).create(again)
        if new.user_id != self.env.user:
            self._act_push(new, "act_given")
        return {"id": "ac%s" % act.id, "next": "ac%s" % new.id}

    def _op_act_reopen(self, a):
        act = self._card(a.get("id"))
        if not act.active:
            act.action_unarchive()
        return {"id": "ac%s" % act.id}

    def _op_act_delete(self, a):
        """Taken away, as the back office's "Cancel"."""
        self._card(a.get("id"), edit=True).unlink()
        return {}

    def _op_act_pin(self, a):
        act = self._card(a.get("id"), see=True)
        act.rvt_pin_ids = [(4 if a.get("on") else 3, self.env.uid)]
        return {"id": "ac%s" % act.id}

    def _op_act_colour(self, a):
        act = self._card(a.get("id"), edit=True)
        act.rvt_colour = a.get("col") if a.get("col") in COLOURS else False
        return {"id": "ac%s" % act.id}

    def _op_act_check(self, a):
        """One line of the checklist ticked or unticked, at once."""
        act = self._card(a.get("id"))
        text, checks = split_note(act.note)
        try:
            line = checks[int(a.get("i"))]
        except (TypeError, ValueError, IndexError):
            raise UserError(self.env._("That line is not there any more. Reload the page.")) from None
        line["on"] = bool(a.get("on"))
        act.with_context(QUIET).note = join_note(text, checks)
        return {"id": "ac%s" % act.id}

    # ---- the phone -----------------------------------------------------------------------------
    def _act_push(self, act, event):
        due = act.date_deadline
        when = self.env._("today") if due == self.env["rvt.config"].today() else due.strftime("%-d %b")
        what = act.summary or split_note(act.note)[0].split("\n")[0][:80] or act.activity_type_id.name or ""
        text = self.env._("%(name)s gave you: %(what)s · due %(when)s", name=self.env.user.name, what=what, when=when)
        self.env["rvt.notify"].sudo()._push(act.user_id, event, text, act)

    @api.model
    def _cron_act_due(self):
        """Every morning: one push to each person whose cards are due that day."""
        today = self.env["rvt.config"].today()
        cards = self.env["mail.activity"].sudo().search(
            [("rvt_card", "=", True), ("active", "=", True), ("date_deadline", "=", today), ("user_id", "!=", False)])
        for user, mine in cards.grouped("user_id").items():
            if not user.active or user.share:
                continue
            names = [act.summary or split_note(act.note)[0].split("\n")[0][:60] or act.activity_type_id.name or "" for act in mine]
            if len(mine) == 1:
                text = self.env._("Due today: %s", names[0])
            else:
                text = self.env._("%(n)s actions due today: %(what)s", n=len(mine),
                                  what=", ".join(names[:3]) + ("…" if len(names) > 3 else ""))
            self.env["rvt.notify"].sudo()._push(user, "act_due", text, mine[:1] if len(mine) == 1 else None)
