"""30 Nov 2026, owner's request: rooms and trades that were one are two.

* "Balcony / wash area", "Passage / foyer" and "Garden / backyard" become "Balcony", "Passage" and "Garden";
  "Wash area", "Foyer" and "Backyard" are new types (created by the data files). A room already named
  "wash area", "foyer" or "backyard" moves to its own type; every other room keeps its type.
* "Aluminium and glass" becomes "Aluminium"; "Glass", "Bird net", "Housekeeping" and "Pest control" are new
  trades (data files). Room types that had aluminium also offer glass; balconies, wash areas and terraces
  offer a bird net; the whole site offers housekeeping and pest control.

Only names still as they were shipped are changed, and trades are only added to room types, so what the
office changed in Setup stays.
"""
from odoo import SUPERUSER_ID, api

RENAMED_TYPES = {
    "rvt_base.entity_type_balcony": ("Balcony / wash area", "Balcony"),
    "rvt_base.entity_type_passage": ("Passage / foyer", "Passage"),
    "rvt_base.entity_type_garden": ("Garden / backyard", "Garden"),
}
# a room of the combined type whose name says it is the other half moves to the new type
MOVED_ROOMS = [
    ("rvt_base.entity_type_balcony", "rvt_base.entity_type_wash", "%wash%", "%balcon%"),
    ("rvt_base.entity_type_passage", "rvt_base.entity_type_foyer", "%foyer%", "%passage%"),
    ("rvt_base.entity_type_garden", "rvt_base.entity_type_backyard", "%backyard%", "%garden%"),
]


def migrate(cr, version):
    env = api.Environment(cr, SUPERUSER_ID, {})
    for xmlid, (before, after) in RENAMED_TYPES.items():
        etype = env.ref(xmlid, raise_if_not_found=False)
        if etype and etype.with_context(lang="en_US").name == before:
            etype.with_context(lang="en_US").name = after

    cr.execute("SELECT 1 FROM information_schema.columns WHERE table_name = 'project_task' AND column_name = 'rvt_entity_type_id'")
    if cr.fetchone():
        for old, new, wanted, other in MOVED_ROOMS:
            old_type, new_type = env.ref(old, raise_if_not_found=False), env.ref(new, raise_if_not_found=False)
            if old_type and new_type:
                cr.execute("""
                    UPDATE project_task SET rvt_entity_type_id = %s
                     WHERE rvt_entity_type_id = %s AND name::text ILIKE %s AND name::text NOT ILIKE %s
                """, (new_type.id, old_type.id, wanted, other))

    alu = env.ref("rvt_base.trade_alu", raise_if_not_found=False)
    if alu and alu.with_context(lang="en_US").name == "Aluminium and glass":
        cr.execute("""
            UPDATE rvt_trade
               SET name = jsonb_build_object('en_US', 'Aluminium', 'gu_IN', 'એલ્યુમિનિયમ', 'hi_IN', 'एल्युमिनियम'),
                   short_name = jsonb_build_object('en_US', 'Alu', 'gu_IN', 'એલ્યુ.', 'hi_IN', 'एल्यु.'),
                   covers = jsonb_build_object('en_US', 'Aluminium windows, sliding doors, section work')
             WHERE id = %s
        """, (alu.id,))
        alu.invalidate_recordset()

    ref = lambda xmlid: env.ref(xmlid, raise_if_not_found=False)
    glass, bnet, hk, pest = ref("rvt_base.trade_glass"), ref("rvt_base.trade_bnet"), ref("rvt_base.trade_hk"), ref("rvt_base.trade_pest")
    Type = env["rvt.entity.type"].with_context(active_test=False)
    if alu and glass:
        for etype in Type.search([("trade_ids", "in", alu.id)]):
            etype.trade_ids = [(4, glass.id)]
    if bnet:
        for xmlid in ("rvt_base.entity_type_balcony", "rvt_base.entity_type_wash", "rvt_base.entity_type_terrace"):
            if ref(xmlid):
                ref(xmlid).trade_ids = [(4, bnet.id)]
    whole = ref("rvt_base.entity_type_whole_site")
    if whole:
        whole.trade_ids = [(4, t.id) for t in (hk, pest) if t]
