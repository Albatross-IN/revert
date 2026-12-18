"""Setup › Drawing sets and Setup › Agencies: add, edit and archive (owner's request, 3 Dec 2026).
New Project › Site: a room or zone type added from the wizard (owner's request, 15 Dec 2026).
New Project › Project and Setup › Site types: a type of site (School…) added, renamed or archived; New Project › Site:
the room list saved as a preset (owner's request, 18 Dec 2026). Same people as for room types.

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
        raise AccessError(self.env._('Changing drawing sets, agencies and room types needs the access "Setup" or '
                                     '"Set up projects". Ask an owner to tick it.'))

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

    @api.model
    def _check_room_types(self, message=None):
        """Room types, types of site and presets made from a room list: the principal consultant, a coordinator or an
        administrator (an owner, or a system administrator). Owner's decisions, 15 and 18 Dec 2026."""
        user = self.env.user
        if user.sudo().has_group("base.group_system") or {"owner", "principal", "coordinator"} & set(user.rvt_roles()):
            return True
        raise AccessError(message or self.env._("Types of site and presets are added by the principal consultant, a "
                                                "coordinator or an administrator."))

    # ---- types of site (18 Dec 2026) -----------------------------------------------------------
    def _op_kind_add(self, a):
        """A type of site typed in New Project (step 1) or Setup › Site types: saved for every later project.
        The same name (any case, archived too) is the one already saved. Answers with its code."""
        self._check_room_types()
        kind, new = self.env["rvt.site.kind"]._rvt_add(a.get("name"), a.get("art"))
        return {"id": kind.code, "n": kind.name, "new": new}

    def _op_kind_save(self, a):
        """Rename a type of site, or give it another picture. Its code, on the projects, stays."""
        self._check_room_types()
        Kind = self.env["rvt.site.kind"].sudo().with_context(active_test=False)
        kind = Kind.search([("code", "=", a.get("id") or "")], limit=1)
        if not kind:
            raise UserError(self.env._("That type of site is not there any more. Reload the page."))
        name = " ".join((a.get("name") or "").split())
        name = name[:1].upper() + name[1:]
        if not name:
            raise UserError(self.env._("Type the name of the type of site."))
        if len(name) > 40:
            raise UserError(self.env._("Keep the name under 40 letters."))
        same = Kind.search([("name", "=ilike", name), ("id", "!=", kind.id)], limit=1)
        if same:
            raise UserError(self.env._("%s is already a type of site.", same.name))
        vals = {"name": name}
        if a.get("art"):
            vals["art"] = a["art"]
        kind.write(vals)
        return {"id": kind.code}

    def _op_kind_archive(self, a):
        """No longer offered (on), or offered again (off). Projects, rooms and presets of the type keep it."""
        self._check_room_types()
        kind = self.env["rvt.site.kind"].sudo().with_context(active_test=False).search(
            [("code", "=", a.get("id") or "")], limit=1)
        if not kind:
            raise UserError(self.env._("That type of site is not there any more. Reload the page."))
        kind.active = not a.get("on", True)
        return {"id": kind.code}

    def _op_preset_save(self, a):
        """New Project › Site › Save as a preset: the project's room list, kept for later projects of its type."""
        self._check_room_types(self.env._("Presets are saved by the principal consultant, a coordinator or an "
                                          "administrator."))
        rooms = [[str(r[0] or ""), str(r[1] or "")] for r in (a.get("rooms") or []) if isinstance(r, (list, tuple)) and len(r) == 2]
        preset, new = self.env["rvt.site.preset"]._rvt_save_from_rooms(a.get("name"), a.get("kind"), rooms)
        return {"id": preset.id, "n": preset.name, "new": new}

    # ---- rooms and zones ---------------------------------------------------------------------
    def _op_etype_add(self, a):
        """A room or zone type typed in the wizard's Site step ("Add"), saved for every later project.

        The same name (any case, archived too) is the one already saved. A new type sorts just above "Other room",
        which stays the last one: a room of a type nobody knows becomes "Other room".

        Added only by the principal consultant, a coordinator or an administrator (an owner, or a system
        administrator): owner's decision, 15 Dec 2026. Everyone else picks from the saved ones."""
        self._check_room_types(self.env._("New rooms and zones are added by the principal consultant, a coordinator or an "
                                          "administrator. Pick one of the saved ones from More."))
        Type = self.env["rvt.entity.type"].sudo().with_context(active_test=False)
        name = " ".join((a.get("name") or "").split())
        name = name[:1].upper() + name[1:]
        if not name:
            raise UserError(self.env._("Type the room's or zone's name."))
        if len(name) > 60:
            raise UserError(self.env._("Keep the name under 60 letters."))
        same = Type.search([("name", "=ilike", name)], limit=1)
        if same:
            same.active = True
            return {"id": same.id, "n": same.name, "new": False}
        kind = self.env["rvt.site.kind"]._rvt_valid(a.get("kind"))
        other = Type.with_context(active_test=True).search([("is_whole_site", "=", False)], order="sequence desc", limit=1)
        if "trades" in a:
            trades = self.env["rvt.trade"].sudo().search([("code", "in", list(a.get("trades") or []))])
        else:
            trades = other.trade_ids
        etype = Type.create({"name": name, "site_kind": kind, "trade_ids": [(6, 0, trades.ids)],
                             "sequence": (other.sequence - 1) if other else 10})
        return {"id": etype.id, "n": etype.name, "new": True}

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
