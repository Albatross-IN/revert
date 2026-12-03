"""Setup › Drawing sets and Setup › Agencies: add, edit and archive (owner's request, 3 Dec 2026).

Only people ticked "Setup" or "Set up projects" change them (owners have both; a coordinator may be given either).
Archiving keeps the record: what was done with it stays as it was, it is only no longer offered. An archived drawing
set is no longer proposed at onboarding; an archived agency is no longer offered on a project, signs in no more, and
gets no more reminders. Both can be restored."""
import re

from odoo import api, models
from odoo.exceptions import AccessError, UserError

from odoo.addons.rvt_notify.models.rvt_notify import e164

from .rvt_desk import LANG_IN, _num

CODE = re.compile(r"^[A-Z0-9][A-Z0-9-]{0,7}$")


class RvtDesk(models.AbstractModel):
    _inherit = "rvt.desk"

    @api.model
    def _check_master_lists(self):
        """Drawing sets and agencies: "Setup" or "Set up projects" (system administrators always)."""
        user = self.env.user
        if user.sudo().has_group("base.group_system") or {"setup", "projects"} & user.rvt_access():
            return True
        raise AccessError(self.env._('Changing drawing sets and agencies needs the access "Setup" or "Set up projects". '
                                     "Ask an owner to tick it."))

    # ---- drawing sets --------------------------------------------------------------------------
    def _op_dtype_save(self, a):
        """Add a standard drawing, or change one (code, name, trade, the client's ticks, days after onboarding)."""
        self._check_master_lists()
        Type = self.env["rvt.drawing.type"].sudo().with_context(active_test=False)
        dtype = Type.browse(_num(a.get("id"))).exists() if a.get("id") else Type
        code = (a.get("code") or "").strip().upper()
        name = (a.get("name") or "").strip()
        if not name:
            raise UserError(self.env._("Type the drawing's name."))
        if not CODE.match(code):
            raise UserError(self.env._("The code is 1 to 8 letters or digits, e.g. EL or FLR. Sheet numbers are made from it."))
        same = Type.search([("code", "=", code), ("id", "!=", dtype.id or 0)], limit=1)
        if same:
            raise UserError(self.env._("The code %(code)s is already used by %(name)s.", code=code, name=same.name))
        trade = self.env["rvt.trade"].sudo().search([("code", "=", a.get("trade"))], limit=1) if a.get("trade") else False
        try:
            offset = int(a.get("off") or 0)
        except (TypeError, ValueError):
            offset = 0
        client = bool(a.get("client"))
        vals = {"code": code, "name": name, "trade_id": trade.id if trade else False, "for_client": client,
                "needs_client_approval": client and bool(a.get("appr")), "due_offset": max(0, min(365, offset))}
        if dtype:
            dtype.write(vals)
        else:
            last = Type.search([], order="sequence desc", limit=1)
            dtype = Type.create(dict(vals, sequence=(last.sequence or 0) + 10))
        return {"id": dtype.id}

    def _op_dtype_archive(self, a):
        """No longer proposed at onboarding (on), or proposed again (off). Drawings made from it stay."""
        self._check_master_lists()
        dtype = self.env["rvt.drawing.type"].sudo().with_context(active_test=False).browse(_num(a.get("id"))).exists()
        if not dtype:
            raise UserError(self.env._("Choose the drawing."))
        dtype.active = not a.get("on", True)
        return {"id": dtype.id}

    # ---- agencies ------------------------------------------------------------------------------
    def _op_agency_save(self, a):
        """Add an agency or change one: its name, every trade it does, its language and its people."""
        self._check_master_lists()
        Partner = self.env["res.partner"].sudo().with_context(active_test=False)
        agency = Partner.browse(_num(a.get("id"))).exists() if a.get("id") else Partner
        if agency and not agency.rvt_is_agency:
            raise UserError(self.env._("Choose the agency."))
        name = (a.get("name") or "").strip()
        if not name:
            raise UserError(self.env._("Type the agency's name."))
        trades = self.env["rvt.trade"].sudo().search([("code", "in", a.get("trades") or [])])
        if not trades:
            raise UserError(self.env._("Tick at least one trade the agency does."))
        lang = LANG_IN.get(a.get("lang"), agency.lang if agency else "gu_IN")
        people = [p for p in (a.get("people") or []) if (p.get("n") or "").strip() or (p.get("ph") or "").strip()]
        # a number stands for one person: the app signs in by it
        for person in people:
            phone = (person.get("ph") or "").strip()
            if not phone:
                continue
            number = e164(phone)
            if not number:
                raise UserError(self.env._("Check the number of %(name)s: ten digits, e.g. 98250 41120.",
                                           name=(person.get("n") or "").strip() or name))
            mine = _num(person.get("id"))
            others = Partner.search([("active", "=", True), ("phone", "!=", False), ("parent_id.rvt_is_agency", "=", True),
                                     ("id", "!=", mine or 0)]).filtered(lambda p: e164(p.phone) == number)
            if others:
                raise UserError(self.env._("%(phone)s is already %(person)s's number at %(firm)s.", phone=phone,
                                           person=others[0].name, firm=others[0].parent_id.name))
        vals = {"name": name, "rvt_trade_ids": [(6, 0, trades.ids)], "lang": lang}
        if agency:
            agency.write(vals)
        else:
            agency = Partner.create(dict(vals, rvt_is_agency=True, is_company=True))
        kept = Partner
        for person in people:
            pvals = {"name": (person.get("n") or "").strip() or name, "phone": (person.get("ph") or "").strip() or False,
                     "lang": lang}
            row = Partner.browse(_num(person.get("id"))).exists() if person.get("id") else Partner
            if row and row.parent_id == agency:
                row.write(dict(pvals, active=True))
            else:
                row = Partner.create(dict(pvals, parent_id=agency.id))
            kept |= row
        # a person taken off the list no longer signs in and is no longer offered; what they did stays theirs
        gone = Partner.search([("parent_id", "=", agency.id), ("active", "=", True), ("id", "not in", kept.ids)])
        if gone:
            self._rvt_sign_out_people(gone)
            gone.write({"active": False})
        return {"id": "a%s" % agency.id}

    def _op_agency_archive(self, a):
        """No longer offered on a project, no sign-in, no reminders (on); offered again (off)."""
        self._check_master_lists()
        agency = self.env["res.partner"].sudo().with_context(active_test=False).browse(_num(a.get("id"))).exists()
        if not agency or not agency.rvt_is_agency:
            raise UserError(self.env._("Choose the agency."))
        if a.get("on", True):
            busy = self.env["rvt.project.trade"].sudo().search([
                ("agency_id", "=", agency.id), ("project_id.active", "=", True), ("project_id.rvt_completed", "=", False)])
            if busy:
                sites = busy.mapped("project_id")
                raise UserError(self.env._(
                    "%(firm)s is the agency of %(n)s open site(s): %(sites)s. Choose another agency there first, or mark "
                    "the site completed.", firm=agency.name, n=len(sites), sites=", ".join(sites.mapped("name")[:5])))
            self._rvt_sign_out_people(agency.child_ids)
            agency.active = False
        else:
            agency.active = True
        return {"id": "a%s" % agency.id}

    @api.model
    def _rvt_sign_out_people(self, people):
        """The app sessions of these people end."""
        if "rvt.api.device" not in self.env:
            return
        users = self.env["res.users"].sudo().with_context(active_test=False).search([("partner_id", "in", people.ids)])
        for device in self.env["rvt.api.device"].sudo().search([("user_id", "in", users.ids)]):
            device._sign_out()
