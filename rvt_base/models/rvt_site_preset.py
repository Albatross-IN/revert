import re

from odoo import api, fields, models
from odoo.exceptions import UserError

from .rvt_entity_type import SITE_KINDS


class RvtSitePreset(models.Model):
    _name = "rvt.site.preset"
    _description = "Site preset"
    _order = "sequence, id"

    name = fields.Char(required=True, translate=True)
    site_kind = fields.Selection(SITE_KINDS, string="Kind of site", required=True, default="home")
    line_ids = fields.One2many("rvt.site.preset.line", "preset_id", string="Entities", copy=True)
    sequence = fields.Integer(default=10)
    active = fields.Boolean(default=True)

    def rvt_entities(self):
        """The entity list this preset proposes: one dict per entity, numbered
        when a type occurs more than once, with the "Whole site" entity last."""
        self.ensure_one()
        out = []
        for line in self.line_ids:
            for i in range(line.count):
                name = line.entity_type_id.name if line.count == 1 else f"{line.entity_type_id.name} {line.number_from + i}"
                out.append({
                    "name": name,
                    "entity_type_id": line.entity_type_id.id,
                    "trade_ids": line.entity_type_id.trade_ids.ids,
                })
        whole = self.env["rvt.entity.type"].search([("is_whole_site", "=", True)], limit=1)
        if whole:
            out.append({"name": whole.name, "entity_type_id": whole.id, "trade_ids": whole.trade_ids.ids})
        return out


    @api.model
    def _rvt_save_from_rooms(self, name, kind, rooms):
        """New Project › Site › "Save as a preset" (owner's choice, 18 Dec 2026): the room list of the project in
        hand becomes a preset for later projects of its type.

        ``rooms`` is the list in order, ``[room name, room type name]``. Rooms of one type become one line, counted;
        "Bedroom 2" and "Bedroom 3" make a line numbered from 2. "Whole site" is left out: onboarding adds it to every
        project. A room whose type is unknown is "Other room". The same name (any case, archived too) is the preset
        already saved: its list is replaced, and it is brought back if archived."""
        Preset = self.sudo().with_context(active_test=False)
        Type = self.env["rvt.entity.type"].sudo().with_context(active_test=False)
        name = " ".join((name or "").split())
        if not name:
            raise UserError(self.env._("Give the preset a name, e.g. School, 12 classrooms."))
        if len(name) > 60:
            raise UserError(self.env._("Keep the preset's name under 60 letters."))
        kind = self.env["rvt.site.kind"]._rvt_valid(kind)
        other = Type.search([("name", "=", "Other room")], limit=1)
        groups = {}
        for room, type_name in rooms or []:
            etype = Type.search([("name", "=", type_name)], limit=1) if type_name else Type
            etype = etype or other
            if not etype or etype.is_whole_site:
                continue
            group = groups.setdefault(etype.id, {"type": etype, "numbers": []})
            match = re.search(r"\s(\d+)$", (room or "").strip())
            group["numbers"].append(int(match.group(1)) if match else None)
        if not groups:
            raise UserError(self.env._("Add the rooms and zones first: a preset is made from them."))
        lines = []
        for i, group in enumerate(groups.values()):
            numbers = group["numbers"]
            count = len(numbers)
            start = min(numbers) if count > 1 and all(numbers) else 1
            lines.append((0, 0, {"entity_type_id": group["type"].id, "count": count, "number_from": start,
                                 "sequence": (i + 1) * 10}))
        preset = Preset.search([("name", "=ilike", name)], limit=1)
        vals = {"site_kind": kind, "active": True, "line_ids": [(5, 0, 0)] + lines}
        if preset:
            preset.write(vals)
            return preset, False
        last = Preset.search([], order="sequence desc", limit=1)
        empty = Preset.search([("line_ids", "=", False)], order="sequence desc", limit=1)
        seq = (last.sequence or 0) + 10
        if empty and empty == last:
            # "Empty" stays the last chip
            seq = empty.sequence
            empty.sequence = seq + 10
        return Preset.create(dict(vals, name=name, sequence=seq)), True


class RvtSitePresetLine(models.Model):
    _name = "rvt.site.preset.line"
    _description = "Site preset line"
    _order = "sequence, id"

    preset_id = fields.Many2one("rvt.site.preset", required=True, ondelete="cascade", index=True)
    entity_type_id = fields.Many2one("rvt.entity.type", string="Entity type", required=True, ondelete="restrict")
    count = fields.Integer(default=1, required=True)
    number_from = fields.Integer(
        string="Numbered from", default=1, required=True,
        help="Two bedrooms beside a master bedroom are Bedroom 2 and Bedroom 3: numbered from 2.")
    sequence = fields.Integer(default=10)

    _count_positive = models.Constraint("check (count > 0)", "The count must be at least 1.")

    @api.depends("entity_type_id", "count")
    def _compute_display_name(self):
        for line in self:
            name = line.entity_type_id.name or ""
            line.display_name = f"{name} × {line.count}" if line.count > 1 else name
