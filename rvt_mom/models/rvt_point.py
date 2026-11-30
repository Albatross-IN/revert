from odoo import api, fields, models
from odoo.exceptions import UserError, ValidationError

from odoo.addons.rvt_base.photos import video_seconds, video_type

FOR_KINDS = [("agency", "An agency"), ("client", "The client"), ("vendor", "A vendor"), ("staff", "Revert staff")]
POINT_LOCK = 7482001    # the first key of the advisory lock that serialises numbering within a project
# an agency marks its point done with a photo: the point stays open until the office has looked at it
REVIEW = [("to_check", "Done, to be checked"), ("change", "Change asked")]


class RvtPoint(models.Model):
    _name = "rvt.point"
    _inherit = ["rvt.live.mixin"]
    _description = "Point"
    _order = "project_id, number desc, id desc"

    project_id = fields.Many2one("project.project", required=True, ondelete="cascade", index=True)
    visit_id = fields.Many2one(
        "rvt.visit", string="Visit", ondelete="set null", index=True,
        help="Empty for a point raised from the office.")
    number = fields.Integer(string="No", copy=False, help="Serial number of the point.")
    text = fields.Text(string="Point", required=True)
    for_kind = fields.Selection(FOR_KINDS, string="For", required=True, default="agency", index=True)
    partner_id = fields.Many2one(
        "res.partner", string="Party", ondelete="restrict", index=True,
        help="The agency (the firm), the client, or the vendor.")
    person_id = fields.Many2one("res.partner", string="Person", ondelete="set null", help="One of the agency's people.")
    user_id = fields.Many2one("res.users", string="Staff member", index=True)
    party_name = fields.Char(string="Named", help="A vendor known only by name.")
    trade_id = fields.Many2one("rvt.trade", string="Trade", ondelete="restrict", index=True)
    entity_id = fields.Many2one(
        "project.task", string="Room or zone", ondelete="set null", index=True,
        domain="[('project_id', '=', project_id), ('rvt_kind', '=', 'entity')]")
    drawing_id = fields.Many2one("rvt.drawing", string="Drawing", ondelete="set null")
    photo = fields.Binary(attachment=True, help="Kept as it was taken; nothing is resized.")
    has_photo = fields.Boolean(compute="_compute_has_photo", store=True)
    due_date = fields.Date(string="By", index=True)
    state = fields.Selection([("open", "Open"), ("closed", "Closed")], default="open", required=True, index=True)
    closed_by_id = fields.Many2one("res.users", string="Closed by")
    closed_by_partner_id = fields.Many2one(
        "res.partner", string="Marked done by", ondelete="set null",
        help="The agency's person who marked the point done from the app.")
    closed_on = fields.Date()
    review_state = fields.Selection(
        REVIEW, string="Check", index=True, copy=False,
        help="The agency marked the point done with a photo and the office has not confirmed it yet, "
             "or the office looked and asked for a change. Empty in every other case.")
    done_on = fields.Date(string="Marked done on", copy=False, help="The day the agency marked the point done.")
    change_note = fields.Text(string="Change asked", copy=False, help="What the office asked to be changed, the last time.")
    change_by_id = fields.Many2one("res.users", string="Change asked by", copy=False)
    change_on = fields.Date(string="Change asked on", copy=False)
    change_count = fields.Integer(string="Times sent back", copy=False)
    photo_version = fields.Integer(
        copy=False, help="Counts the changes of the two photos. It is part of a photo's address on the screens, "
                         "so a phone or a browser never shows an earlier photo from its own memory.")
    close_note = fields.Text(string="Closing note")
    close_photo = fields.Binary(attachment=True)
    has_close_photo = fields.Boolean(compute="_compute_has_photo", store=True)
    photo_video = fields.Char(string="Photo is a video", copy=False, help="The video type when the photo is a video.")
    close_photo_video = fields.Char(string="Closing photo is a video", copy=False)
    # a video shows as its first frame with its length, as on WhatsApp; the size it had before the phone made it smaller
    photo_poster = fields.Binary(attachment=True, copy=False)
    close_photo_poster = fields.Binary(attachment=True, copy=False)
    photo_seconds = fields.Integer(copy=False)
    close_photo_seconds = fields.Integer(copy=False)
    photo_original_size = fields.Integer(copy=False, help="Bytes the video had before the phone made it smaller.")
    close_photo_original_size = fields.Integer(copy=False)
    client_confirmed = fields.Boolean(
        string="Confirmed for the client", default=True,
        help="A point for the client is shown to the client only once the office confirms it.")
    sent_count = fields.Integer(string="Times sent", copy=False)
    last_sent_on = fields.Datetime(copy=False)
    raised_by_id = fields.Many2one("res.users", string="Raised by", default=lambda self: self.env.user)
    raised_on = fields.Datetime(default=fields.Datetime.now)
    client_uid = fields.Char(
        string="Device id", copy=False, index=True,
        help="Given by the phone that wrote the point without network, so that sending it twice creates it once.")
    legacy_activity_id = fields.Integer(string="Earlier MOM entry", copy=False, index=True)
    legacy_task_id = fields.Many2one("project.task", string="Earlier task", ondelete="set null", copy=False)
    party_label = fields.Char(string="For whom", compute="_compute_party_label")

    _client_uid_uniq = models.UniqueIndex("(client_uid) WHERE client_uid IS NOT NULL", "This point was received already.")
    _legacy_uniq = models.UniqueIndex(
        "(legacy_activity_id) WHERE legacy_activity_id IS NOT NULL AND legacy_activity_id > 0",
        "This earlier MOM entry was moved already.")

    @api.depends("photo", "close_photo")
    def _compute_has_photo(self):
        for point in self.with_context(bin_size=True):
            point.has_photo = bool(point.photo)
            point.has_close_photo = bool(point.close_photo)

    @api.depends("for_kind", "partner_id", "user_id", "party_name")
    def _compute_party_label(self):
        for point in self:
            point.party_label = point._rvt_party_label()

    def _rvt_party_label(self):
        self.ensure_one()
        if self.for_kind == "staff":
            return self.user_id.name or self.env._("Office")
        if self.for_kind == "client":
            return self.partner_id.name or self.project_id.sudo().rvt_client_id.name or self.env._("Client")
        return self.partner_id.name or self.party_name or self.env._("Not named")

    @api.depends("number", "text")
    def _compute_display_name(self):
        for point in self:
            text = (point.text or "").strip().split("\n")[0]
            point.display_name = "%s · %s" % (point.number, text[:60]) if point.number else text[:60]

    @api.constrains("for_kind", "partner_id", "user_id")
    def _check_party(self):
        for point in self:
            if point.legacy_activity_id:
                continue
            if point.for_kind == "agency" and not point.partner_id:
                raise ValidationError(self.env._("Choose the agency this point is for."))
            if point.for_kind == "staff" and not point.user_id:
                raise ValidationError(self.env._("Choose the staff member this point is for."))

    @api.constrains("visit_id", "project_id")
    def _check_visit_project(self):
        for point in self:
            if point.visit_id and point.visit_id.project_id != point.project_id:
                raise ValidationError(self.env._("That visit belongs to another project."))

    # ------------------------------------------------------------------
    @api.model
    def _rvt_prepare(self, vals):
        """Defaults that follow from the project: the client, the agency's trade,
        the confirmation setting, the serial number."""
        vals = dict(vals)
        project = self.env["project.project"].sudo().browse(vals.get("project_id"))
        kind = vals.get("for_kind") or "agency"
        if kind == "client":
            if not vals.get("partner_id"):
                vals["partner_id"] = project.rvt_client_id.id
            if "client_confirmed" not in vals:
                vals["client_confirmed"] = not self.env["rvt.config"].get("client_points_need_confirmation")
        else:
            vals.setdefault("client_confirmed", True)
        if kind == "agency" and vals.get("partner_id") and not vals.get("trade_id"):
            plan = project.rvt_trade_plan_ids.filtered(lambda p: p.agency_id.id == vals["partner_id"])[:1]
            vals["trade_id"] = plan.trade_id.id
        if vals.get("entity_id") and not vals.get("trade_id") and kind == "agency":
            vals["trade_id"] = False
        return vals

    @staticmethod
    def _rvt_mark_videos(vals):
        """A photo field may carry a video: its type is kept beside it."""
        for field, mark in (("photo", "photo_video"), ("close_photo", "close_photo_video")):
            if field in vals:
                vals[mark] = video_type(vals[field]) or False
                vals[field + "_seconds"] = video_seconds(vals[field]) if vals[mark] else 0
                if not vals[mark]:
                    vals.update({field + "_poster": False, field + "_original_size": 0})
        return vals

    @api.model_create_multi
    def create(self, vals_list):
        vals_list = [self._rvt_prepare(v) if not v.get("legacy_activity_id") else dict(v) for v in vals_list]
        vals_list = [self._rvt_mark_videos(v) for v in vals_list]
        last = {}
        for vals in vals_list:
            if vals.get("number"):
                continue
            pid = vals.get("project_id")
            if pid not in last:
                # every project counts its own points from 1; two people writing at the same
                # moment wait for each other instead of taking the same number
                self.env.cr.execute("SELECT pg_advisory_xact_lock(%s, %s)", (POINT_LOCK, int(pid or 0)))
                top = self.sudo().search([("project_id", "=", pid)], order="number desc", limit=1)
                last[pid] = top.number
            last[pid] += 1
            vals["number"] = last[pid]
        return super().create(vals_list)

    def write(self, vals):
        if "photo" in vals or "close_photo" in vals:
            vals = self._rvt_mark_videos(dict(vals))
        res = super().write(vals)
        if "photo" in vals or "close_photo" in vals:
            for point in self:
                super(RvtPoint, point).write({"photo_version": point.photo_version + 1})
        return res

    # ------------------------------------------------------------------
    def _rvt_staff(self):
        self.env["project.project"]._rvt_check_staff()
        for project in self.project_id:
            project.check_access("read")

    @api.model
    def rvt_add(self, vals_list):
        """Write points, one or many. A point that carries a ``client_uid`` already
        received is returned as it is, so a phone can send the same batch twice."""
        self.env["project.project"]._rvt_check_staff()
        out = self.browse()
        allowed = {
            "project_id", "visit_id", "text", "for_kind", "partner_id", "person_id", "user_id", "party_name",
            "trade_id", "entity_id", "drawing_id", "photo", "due_date", "client_uid",
        }
        for vals in vals_list:
            uid = vals.get("client_uid")
            if uid:
                known = self.sudo().search([("client_uid", "=", uid)], limit=1)
                if known:
                    out |= known
                    continue
            project = self.env["project.project"].browse(vals.get("project_id")).exists()
            if not project:
                raise UserError(self.env._("Choose the project."))
            project.check_access("read")
            if not (vals.get("text") or "").strip():
                raise UserError(self.env._("Say what is needed."))
            clean = {k: v for k, v in vals.items() if k in allowed}
            clean["text"] = clean["text"].strip()
            out |= self.sudo().create(dict(clean, raised_by_id=self.env.uid))
        return out.ids

    def action_close(self, note=None, photo=None):
        """A point stays open until it is closed with a note or a photo."""
        self._rvt_staff()
        today = self.env["rvt.config"].today()
        note = (note or "").strip()
        for point in self.sudo().filtered(lambda p: p.state == "open"):
            vals = {"state": "closed", "closed_by_id": self.env.uid, "closed_on": today, "review_state": False}
            if point.review_state == "to_check":
                # the agency's own note and photo of the finished work stay, unless the office gives its own
                if note:
                    vals["close_note"] = note
                if photo:
                    vals["close_photo"] = photo
            else:
                vals.update({"close_note": note or False, "close_photo": photo or False,
                             "closed_by_partner_id": False, "done_on": False})
            point.write(vals)
            point._rvt_after_close()
        return True

    def _rvt_after_close(self):
        """A line that waited for this point is free again."""
        lines = self.env["project.task"].sudo().search([
            ("rvt_wait_point_id", "=", self.id), ("rvt_work_state", "=", "waiting")])
        lines.write({"rvt_work_state": "not_started"})

    def action_reopen(self):
        """Not right yet: the point is open again, and the closing note and photo make room for the next ones."""
        self._rvt_staff()
        self.sudo().filtered(lambda p: p.state == "closed").write({
            "state": "open", "closed_by_id": False, "closed_by_partner_id": False, "closed_on": False,
            "close_note": False, "close_photo": False, "review_state": False, "done_on": False})
        return True

    def rvt_agency_done(self, note=None, photo=None, person=None):
        """The agency marks its own point done from the app, with a photo of the finished work.
        The point is not closed by that: it waits for the office, which looks at the photo beside the one
        taken when the point was raised and either confirms it (action_solved) or asks for a change
        (action_ask_change). The office is told."""
        self.ensure_one()
        self.check_access("read")
        point = self.sudo()
        person = person or self.env.user.partner_id
        if point.for_kind != "agency" or point.partner_id != person.commercial_partner_id:
            raise UserError(self.env._("This point is not yours."))
        if point.state != "open" or point.review_state == "to_check":
            return True
        if not photo:
            raise UserError(self.env._("Add a photo of the finished work."))
        point.write({
            "review_state": "to_check", "done_on": self.env["rvt.config"].today(), "closed_by_partner_id": person.id,
            "close_note": (note or "").strip() or False, "close_photo": photo})
        project = point.project_id
        staff = point.raised_by_id | project.rvt_coordinator_ids | point.change_by_id
        staff = staff.filtered(lambda u: u.active and not u.share)
        if staff:
            self.env["rvt.notify"].send("point_done", point, staff, agency=point.partner_id.name, person=person.name)
        return True

    def action_solved(self):
        """The office looked at the photo of the finished work and the point is solved: it closes.
        The agency's note and photo stay on it, with who confirmed it and when."""
        self._rvt_staff()
        today = self.env["rvt.config"].today()
        for point in self.sudo().filtered(lambda p: p.state == "open" and p.review_state == "to_check"):
            point.write({"state": "closed", "closed_by_id": self.env.uid, "closed_on": today, "review_state": False})
            point._rvt_after_close()
        return True

    def action_ask_change(self, note):
        """The office looked and the work is not right yet: the point goes back to the agency with what
        has to change. The agency is told, does it, and marks the point done again with a new photo.
        Also for a point that was closed already, when the work turns out not to be right after all."""
        self.ensure_one()
        self._rvt_staff()
        note = (note or "").strip()
        if not note:
            raise UserError(self.env._("Say what has to change."))
        point = self.sudo()
        if point.for_kind != "agency" or not point.closed_by_partner_id or (
                point.state == "open" and point.review_state != "to_check"):
            raise UserError(self.env._("This point is not waiting to be checked."))
        point.write({
            "state": "open", "closed_by_id": False, "closed_on": False,
            "review_state": "change", "change_note": note, "change_by_id": self.env.uid,
            "change_on": self.env["rvt.config"].today(), "change_count": point.change_count + 1})
        people = point._rvt_party_people()
        if people:
            self.env["rvt.notify"].send("point_change", point, people, note=note)
        return True

    def _rvt_party_people(self):
        """The agency's people who hear about this point: its contacts on the project's trade plan
        and the person who marked it done; the firm itself when there is nobody else."""
        self.ensure_one()
        partner = self.partner_id
        plans = self.project_id.sudo().rvt_trade_plan_ids.filtered(lambda p: p.agency_id == partner)
        return (plans.contact_ids | self.closed_by_partner_id) or partner

    def action_confirm(self):
        """The office confirms a client point: the client sees it from now on and is told."""
        self._rvt_staff()
        for point in self.sudo().filtered(lambda p: p.for_kind == "client" and not p.client_confirmed):
            point.client_confirmed = True
            point._rvt_tell_client()
        return True

    def _rvt_tell_client(self):
        self.ensure_one()
        contacts = self.project_id.sudo().rvt_client_contact_ids
        if contacts and self.state == "open":
            sent = self.env["rvt.notify"].send("client_item", self, contacts)
            if sent:
                self.write({"sent_count": self.sent_count + 1, "last_sent_on": fields.Datetime.now()})

    def rvt_client_done(self, partner=None):
        """The client marks its own item as done."""
        self.ensure_one()
        point = self.sudo()
        if point.for_kind != "client" or not point.client_confirmed or point.state != "open":
            raise UserError(self.env._("This item is not open for you."))
        partner = partner or self.env.user.partner_id
        point.write({
            "state": "closed", "closed_on": self.env["rvt.config"].today(),
            "close_note": self.env._("Marked done by %s", partner.name)})
        point._rvt_after_close()
        return True

    def rvt_cell_line(self):
        """The work line of this point's room and trade, when it is the last open point there:
        the screen then offers "mark done"."""
        self.ensure_one()
        point = self.sudo()
        if not (point.entity_id and point.trade_id):
            return False
        line = self.env["project.task"].sudo().search([
            ("parent_id", "=", point.entity_id.id), ("rvt_kind", "=", "work"), ("rvt_trade_id", "=", point.trade_id.id)], limit=1)
        if not line or line.rvt_work_state == "done":
            return False
        others = self.sudo().search_count([
            ("project_id", "=", point.project_id.id), ("state", "=", "open"), ("id", "!=", point.id),
            ("entity_id", "=", point.entity_id.id), ("trade_id", "=", point.trade_id.id)])
        return False if others else line.id
