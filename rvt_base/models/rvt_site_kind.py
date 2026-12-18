"""Types of site (Home, Office, Clinic, School…): a list the office keeps, not a list in the code.

Owner's request, 18 Dec 2026: "an option from where they can create a type of site manually" (a school
project was being onboarded). The three fields that name a type of site (a project's, a room type's and a
preset's) stay selections whose values are the type's ``code``; their options are read from this list. So the
values already stored on projects stay as they are, and the screens and the API keep sending the same codes.

The four types Release 1 shipped with (home, office, clinic, other) are built in: their codes never change and
they cannot be archived, because the screens treat them specially ("other" is "Any site" for a room type). A type
added by the office can be renamed, given another picture and archived; an archived one stays on the projects and
rooms that have it, and is no longer offered."""
import re

from odoo import api, fields, models
from odoo.exceptions import UserError

BUILT_IN = ("home", "office", "clinic", "other")
# the drawing on a project's card; the screens have these three buildings
ARTS = [("home", "House"), ("office", "Office block"), ("clinic", "Clinic")]
# "any" stands for "other" on the screens (a room type for any site), so it is never a code
RESERVED = set(BUILT_IN) | {"any", "false", "none"}


def site_kinds(model):
    """The options of a "type of site" selection field: every type, archived ones too, so that a project or a
    room of an archived type still shows its name. Offered lists hide the archived ones themselves."""
    return model.env["rvt.site.kind"]._rvt_selection()


class RvtSiteKind(models.Model):
    _name = "rvt.site.kind"
    _description = "Type of site"
    _order = "sequence, id"

    name = fields.Char(required=True, translate=True)
    code = fields.Char(
        index=True, copy=False,
        help="Stored on projects, room types and presets. Made from the name when the type is added; never changes.")
    art = fields.Selection(ARTS, string="Picture", required=True, default="office",
                           help="The building drawn on the project's card.")
    is_system = fields.Boolean(string="Built in", readonly=True, copy=False)
    sequence = fields.Integer(default=100)
    active = fields.Boolean(default=True)

    _code_unique = models.Constraint("unique(code)", "Two types of site cannot have the same code.")
    _code_set = models.Constraint("check (code is not null)", "A type of site needs a code.")

    # ---- the selection --------------------------------------------------------------------------
    @api.model
    def _rvt_selection(self):
        kinds = self.sudo().with_context(active_test=False).search([])
        return [(k.code, k.name) for k in kinds]

    @api.model
    def _rvt_by_code(self, code, active_only=False):
        Kind = self.sudo() if active_only else self.sudo().with_context(active_test=False)
        return Kind.search([("code", "=", code or "")], limit=1) if code else Kind.browse()

    @api.model
    def _rvt_valid(self, code, default="other"):
        """A code sent by a screen, or ``default`` when it names no type ("any" is "other")."""
        code = {"any": "other"}.get(code, code)
        return code if code and self._rvt_by_code(code) else default

    @api.model
    def _rvt_art(self, code):
        """What the screens draw for a type: the built-in ones by their own code (as before), the others by
        the picture chosen for them."""
        if not code or code in BUILT_IN:
            return code or "home"
        return self._rvt_by_code(code).art or "office"

    # ---- codes ----------------------------------------------------------------------------------
    @api.model
    def _rvt_new_code(self, name):
        base = re.sub(r"[^a-z0-9]+", "_", (name or "").lower()).strip("_")[:30].strip("_") or "site"
        if base in RESERVED:
            base = "site_" + base
        taken = set(self.sudo().with_context(active_test=False).search([]).mapped("code"))
        code, n = base, 2
        while code in taken:
            code, n = "%s_%s" % (base, n), n + 1
        return code

    @api.model_create_multi
    def create(self, vals_list):
        for vals in vals_list:
            if not vals.get("code"):
                vals["code"] = self._rvt_new_code(vals.get("name"))
            if vals.get("code") in RESERVED and not vals.get("is_system"):
                raise UserError(self.env._("The code %s is kept for the built-in types.", vals["code"]))
        return super().create(vals_list)

    def write(self, vals):
        if "code" in vals and any(k.code != vals["code"] for k in self):
            raise UserError(self.env._("The code of a type of site never changes: projects keep it. Rename it instead."))
        if vals.get("active") is False and self.filtered("is_system"):
            raise UserError(self.env._("%s is built in and cannot be archived.", self.filtered("is_system")[0].name))
        if "is_system" in vals and not self.env.su:
            vals.pop("is_system")
        return super().write(vals)

    @api.ondelete(at_uninstall=False)
    def _unlink_never_used(self):
        for kind in self:
            if kind.is_system:
                raise UserError(self.env._("%s is built in and cannot be deleted.", kind.name))
            if kind._rvt_use_count():
                raise UserError(self.env._("%s is used by projects, rooms or presets. Archive it instead: they keep it.",
                                           kind.name))

    # ---- use ------------------------------------------------------------------------------------
    def _rvt_use_count(self):
        """How many projects, room types and presets have this type (archived ones included)."""
        self.ensure_one()
        env = self.env
        count = 0
        for model, field in (("project.project", "rvt_site_kind"), ("rvt.entity.type", "site_kind"),
                             ("rvt.site.preset", "site_kind")):
            Model = env.get(model)
            if Model is not None and field in Model._fields:
                count += Model.sudo().with_context(active_test=False).search_count([(field, "=", self.code)])
        return count

    @api.model
    def _rvt_add(self, name, art=None):
        """A type typed by someone in the office. The same name (any case, archived too) is the one already saved,
        brought back if it was archived. Sorts after the others, before "Any site"."""
        Kind = self.sudo().with_context(active_test=False)
        name = " ".join((name or "").split())
        name = name[:1].upper() + name[1:]
        if not name:
            raise UserError(self.env._("Type the name of the type of site, e.g. School."))
        if len(name) > 40:
            raise UserError(self.env._("Keep the name under 40 letters."))
        same = Kind.search([("name", "=ilike", name)], limit=1)
        if same:
            if not same.active:
                same.active = True
            return same, False
        last = Kind.search([("code", "!=", "other")], order="sequence desc", limit=1)
        other = Kind.search([("code", "=", "other")], limit=1)
        seq = (last.sequence or 0) + 10
        if other and other.sequence <= seq:
            other.sequence = seq + 1000
        kind = Kind.create({"name": name, "art": art if art in dict(ARTS) else "office", "sequence": seq})
        return kind, True
