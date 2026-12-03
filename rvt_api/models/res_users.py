from odoo import api, models
from odoo.exceptions import AccessDenied
from odoo.http import request

from odoo.addons.rvt_notify.models.rvt_notify import e164
from odoo.addons.rvt_project.models.rvt_picture import short_name


class ResUsers(models.Model):
    _inherit = "res.users"

    def authenticate(self, credential, user_agent_env):
        """A store reviewer's sign-in works in the app only (the API's login), never in the web window, the
        external API or anything else: its rights are an office person's, its data the demonstration project's."""
        auth_info = super().authenticate(credential, user_agent_env)
        user = self.env["res.users"].sudo().browse(auth_info.get("uid"))
        if user and user.has_group("rvt_base.group_rvt_store_review"):
            path = request.httprequest.path if request else ""
            if not path.startswith("/api/rvt/"):
                raise AccessDenied()
        return auth_info

    def rvt_api_role(self):
        """Which app a person gets: staff, agency or client. Nothing for anybody else."""
        self.ensure_one()
        # Asked in superuser mode, always. The framework keeps a user's groups in a cache filled by
        # the first question, and an agency person or a client may not read their own groups: asked
        # under their own rights first (a request with a token, right after a restart), the cache
        # would keep "no groups" and lock them out until the next restart.
        user = self.sudo()
        if user.has_group("rvt_base.group_rvt_staff"):
            return "staff"
        if user.has_group("rvt_base.group_rvt_agency"):
            return "agency"
        if user.has_group("rvt_base.group_rvt_client"):
            return "client"
        return False

    def rvt_api_me(self):
        self.ensure_one()
        partner = self.partner_id.sudo()
        role = self.rvt_api_role()
        me = {
            "id": self.id, "name": self.name, "short": short_name(self.name), "role": role,
            "roles": [r for r in self.rvt_roles() if r in ("owner", "principal", "designer", "coordinator")],
            "login": self.login if role == "staff" else "", "phone": partner.phone or "",
            "prefs": partner.rvt_prefs(),
        }
        if role == "agency":
            firm = partner.commercial_partner_id
            me["agency"] = {"id": firm.id, "name": firm.name, "trades": firm.rvt_trade_ids.mapped("code")}
        return me

    @api.model
    def _rvt_person_for_phone(self, phone):
        """Who may sign in with this number: an agency's person, or a client contact of an onboarded
        project. Returns (partner, role), or nothing."""
        number = e164(phone)
        if not number:
            return self.env["res.partner"], False
        Partner = self.env["res.partner"].sudo()
        tail = number[-10:]
        candidates = Partner.search([("phone", "!=", False), ("phone", "like", tail[-4:])])
        candidates = candidates.filtered(lambda p: e164(p.phone) == number)
        Project = self.env["project.project"].sudo()
        for person in candidates:
            # an archived agency (Setup › Agencies) signs in no more
            if person.commercial_partner_id.rvt_is_agency and person.commercial_partner_id.active:
                return person, "agency"
        for person in candidates:
            if Project.search_count([("rvt_onboarded", "=", True), ("rvt_client_contact_ids", "in", person.ids)]):
                return person, "client"
        return self.env["res.partner"], False

    @api.model
    def _rvt_user_for_person(self, person, role):
        """The app account of an agency person or a client contact; made at their first sign-in.
        It has no password: the code on WhatsApp is the only way in."""
        person = person.sudo()
        user = self.sudo().with_context(active_test=False).search([("partner_id", "=", person.id)], limit=1)
        group = self.env.ref("rvt_base.group_rvt_agency" if role == "agency" else "rvt_base.group_rvt_client")
        if user:
            if user.share and group not in user.group_ids:
                user.write({"group_ids": [(4, group.id)]})
            if not user.active:
                user.active = True
            return user
        login = "rvt:%s" % e164(person.phone)
        if self.sudo().with_context(active_test=False).search_count([("login", "=", login)]):
            # the same number stands on a second contact card whose account exists: each card keeps its own
            login = "%s:%s" % (login, person.id)
        return self.sudo().with_context(no_reset_password=True).create({
            "name": person.name, "login": login, "partner_id": person.id,
            "group_ids": [(6, 0, [group.id])],
        })
