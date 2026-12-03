"""Points that remind their agency by themselves, and the other side told of a message on a point
(owner's request, 30 Nov 2026)."""
from odoo import fields, models

from odoo.addons.rvt_project.models.rvt_picture import day_month, short_name

REMIND_DAYS = "rvt.point_remind_days"


class RvtPoint(models.Model):
    _inherit = "rvt.point"

    reminded_on = fields.Date(string="Last reminded", copy=False,
                              help="The last day the agency was reminded of this point by the system.")

    def _rvt_agency_people(self):
        self.ensure_one()
        point = self.sudo()
        return point.person_id or point.project_id._rvt_people_of(point.partner_id)

    def _rvt_cron_remind_due(self):
        """Every morning: an open point of an agency, with a date to finish it, is sent to the agency again
        every few days (Setup > Limits, 0 = never) and on its last day, until the agency marks it done.
        After that date it is the office's to chase. Sites marked completed are left alone."""
        days = self.env["ir.config_parameter"].sudo().get_int(REMIND_DAYS, 2)
        if days <= 0:
            return 0
        today = self.env["rvt.config"].today()
        points = self.sudo().search([
            ("state", "=", "open"), ("for_kind", "=", "agency"), ("partner_id", "!=", False), ("partner_id.active", "=", True),
            ("review_state", "!=", "to_check"), ("due_date", ">=", today),
            ("project_id.rvt_completed", "=", False)], order="project_id, number")
        sent = 0
        for point in points:
            if point.reminded_on == today:
                continue
            since = point.reminded_on or self.env["rvt.config"].to_date(point.raised_on) or today
            if point.due_date != today and (today - since).days < days:
                continue
            people = point._rvt_agency_people()
            if people:
                self.env["rvt.notify"].send("point_due", point, people, date=day_month(point.due_date))
                sent += 1
            point.reminded_on = today
        return sent

    def _rvt_tell_about_message(self, message):
        super()._rvt_tell_about_message(message)
        point = self.sudo()
        what = message.text or {"photo": self.env._("a photo"), "voice": self.env._("a voice note"),
                                "video": self.env._("a video")}.get(message.kind, "")
        if message.user_id and point.for_kind == "agency" and point.partner_id:
            people = point._rvt_agency_people()
            if people:
                self.env["rvt.notify"].send("point_msg", point, people, by=short_name(message.user_id.name), msg=what)
        elif message.partner_id:
            staff = point.raised_by_id | point.project_id.rvt_coordinator_ids | point.change_by_id
            staff = (staff | point.message_ids.user_id).filtered(lambda u: u.active and not u.share)
            if staff:
                self.env["rvt.notify"].send("point_msg", point, staff, by=message.partner_id.name, msg=what)
