from odoo.exceptions import AccessError, UserError
from odoo.tests import new_test_user, tagged

from odoo.addons.rvt_project.tests.common import RvtCommon


@tagged("post_install", "-at_install")
class TestDeskSetup(RvtCommon):
    """3 Dec 2026: Setup › Drawing sets and Agencies: add, change, archive, restore; only "Setup" or "Set up projects"."""

    def setUp(self):
        super().setUp()
        self.Desk = self.env["rvt.desk"]
        self.project, _r = self.onboard()  # ag_elec, ag_civil, ag_pop, ag_carp work on an open site
        self.setter = new_test_user(self.env, "t_setter", groups="rvt_base.group_rvt_coordinator", name="Nisha Coordinator")
        self.setter.write({"group_ids": [(4, self.env.ref("rvt_base.group_rvt_acc_projects").id)]})

    def op(self, user, name, args):
        return self.Desk.with_user(user).op(name, args)

    def test_only_setup_or_set_up_projects(self):
        self.assertNotIn("setup", self.designer.rvt_access())
        for name, args in (("dtype_save", {"code": "XX", "name": "X"}), ("agency_save", {"name": "X", "trades": ["elec"]}),
                           ("dtype_flag", {"id": 1, "flag": "client"})):
            with self.assertRaises(AccessError, msg=name):
                self.op(self.designer, name, args)
        self.assertTrue(self.op(self.setter, "dtype_save", {"code": "mrx", "name": "Glass details", "trade": "elec", "off": 5}))
        self.assertTrue(self.op(self.owner, "agency_save", {"name": "Owner's agency", "trades": ["elec"]}))

    def test_drawing_sets(self):
        Type = self.env["rvt.drawing.type"].with_context(active_test=False)
        new = self.op(self.setter, "dtype_save", {"code": "mrx", "name": "Glass details", "trade": "elec", "client": True,
                                                  "appr": True, "off": 400})
        dtype = Type.browse(new["id"])
        self.assertEqual((dtype.code, dtype.trade_id.code, dtype.for_client, dtype.needs_client_approval, dtype.due_offset),
                         ("MRX", "elec", True, True, 365))
        with self.assertRaises(UserError, msg="a code is one drawing"):
            self.op(self.setter, "dtype_save", {"code": "MRX", "name": "Other"})
        with self.assertRaises(UserError):
            self.op(self.setter, "dtype_save", {"code": "bad code!", "name": "Other"})
        # changed: name, general set, not for the client (so the client does not approve either)
        self.op(self.setter, "dtype_save", {"id": dtype.id, "code": "MRX", "name": "Glass and mirror details", "trade": "",
                                            "client": False, "appr": True, "off": 9})
        self.assertEqual((dtype.name, dtype.trade_id.id, dtype.needs_client_approval, dtype.due_offset),
                         ("Glass and mirror details", False, False, 9))
        proposal = lambda: [r["code"] for r in self.env["project.project"].with_user(self.setter).rvt_drawing_proposal([self.trade["elec"].id])]
        self.assertIn("MRX", proposal())
        self.op(self.setter, "dtype_archive", {"id": dtype.id, "on": True})
        self.assertFalse(dtype.active)
        self.assertNotIn("MRX", proposal(), "an archived drawing is not proposed")
        row = next(d for d in self.Desk.with_user(self.setter)._masters()["dtypes"] if d["id"] == dtype.id)
        self.assertTrue(row["arch"], "the desk still lists it, to restore")
        self.op(self.setter, "dtype_archive", {"id": dtype.id, "on": False})
        self.assertTrue(dtype.active)

    def test_agencies(self):
        made = self.op(self.setter, "agency_save", {"name": "Shivam Glass", "trades": ["elec", "pop"], "lang": "gu", "people": [
            {"n": "Vishal Patel", "ph": "98990 50661"}, {"n": "Site man", "ph": ""}]})
        agency = self.env["res.partner"].browse(int(made["id"][1:]))
        self.assertEqual(sorted(agency.rvt_trade_ids.mapped("code")), ["elec", "pop"])
        self.assertEqual(sorted(agency.child_ids.mapped("name")), ["Site man", "Vishal Patel"])
        vishal = agency.child_ids.filtered(lambda p: p.name == "Vishal Patel")
        site = agency.child_ids.filtered(lambda p: p.name == "Site man")
        # changed: one trade only, a person removed, one added, a number corrected
        self.op(self.setter, "agency_save", {"id": made["id"], "name": "Shivam Glass", "trades": ["pop"], "lang": "en", "people": [
            {"id": vishal.id, "n": "Vishal Patel", "ph": "98990 50662"}, {"n": "Ravi", "ph": "97250 11111"}]})
        self.assertEqual(agency.rvt_trade_ids.mapped("code"), ["pop"])
        self.assertEqual((vishal.phone, site.active, agency.lang), ("98990 50662", False, "en_US"))
        self.assertIn("Ravi", agency.child_ids.mapped("name"))
        # a number is one person
        with self.assertRaises(UserError):
            self.op(self.setter, "agency_save", {"name": "Copy", "trades": ["elec"], "people": [{"n": "X", "ph": "98990 50662"}]})
        with self.assertRaises(UserError):
            self.op(self.setter, "agency_save", {"name": "No trade", "trades": []})
        # archived: not on an open site; then gone from the choices, kept by name, refused when chosen, restored
        with self.assertRaises(UserError, msg="the agency of an open site"):
            self.op(self.setter, "agency_archive", {"id": "a%s" % self.ag_elec.id, "on": True})
        self.op(self.setter, "agency_archive", {"id": made["id"], "on": True})
        self.assertFalse(agency.active)
        rows = {a["id"]: a for a in self.Desk.with_user(self.owner).snapshot()["agencies"]}
        self.assertTrue(rows[made["id"]]["arch"])
        self.assertFalse(rows["a%s" % self.ag_elec.id]["arch"])
        with self.assertRaises(UserError):
            self.op(self.owner, "assign", {"project": self.project.id, "trade": "pop", "agency": made["id"]})
        self.op(self.setter, "agency_archive", {"id": made["id"], "on": False})
        self.assertTrue(agency.active)
        self.op(self.owner, "assign", {"project": self.project.id, "trade": "pop", "agency": made["id"]})

    def test_room_types_added_in_the_wizard(self):
        """15 Dec 2026: "Add" in New Project › Site saves a room or zone type, offered on every later project."""
        Type = self.env["rvt.entity.type"].with_context(active_test=False)
        other = self.env.ref("rvt_base.entity_type_other_room")
        # only the principal consultant, a coordinator or an administrator; a designer is refused even with "Set up projects"
        self.designer.write({"group_ids": [(4, self.env.ref("rvt_base.group_rvt_acc_projects").id)]})
        self.assertIn("projects", self.designer.rvt_access())
        with self.assertRaises(AccessError):
            self.op(self.designer, "etype_add", {"name": "Terrace", "kind": "home", "trades": ["civ"]})
        self.assertTrue(self.op(self.principal, "etype_add", {"name": "Principal's cabin", "kind": "office"})["new"])
        made = self.op(self.setter, "etype_add", {"name": "  walk-in   wardrobe ", "kind": "home", "trades": ["elec", "carp", "nope"]})
        etype = Type.browse(made["id"])
        self.assertEqual((made["n"], made["new"], etype.site_kind, sorted(etype.trade_ids.mapped("code"))),
                         ("Walk-in wardrobe", True, "home", ["carp", "elec"]))
        # "Other room" stays the last type: a room of a type nobody knows still becomes "Other room"
        self.assertEqual(etype.sequence, other.sequence - 1)
        self.assertEqual(self.env["rvt.entity.type"].search([("is_whole_site", "=", False)], order="sequence desc", limit=1), other)
        # the same name in any case is the one already saved; an archived one comes back
        again = self.op(self.owner, "etype_add", {"name": "WALK-IN WARDROBE", "kind": "office"})
        self.assertEqual((again["id"], again["new"], etype.site_kind), (etype.id, False, "home"))
        etype.active = False
        self.assertEqual(self.op(self.setter, "etype_add", {"name": "Walk-in wardrobe"})["id"], etype.id)
        self.assertTrue(etype.active)
        # no trades sent: those of "Other room"; "any" is every kind of site
        bare = Type.browse(self.op(self.setter, "etype_add", {"name": "Fire exit lobby", "kind": "any"})["id"])
        self.assertEqual((bare.site_kind, bare.trade_ids), ("other", other.trade_ids))
        for bad in ("   ", "x" * 61):
            with self.assertRaises(UserError):
                self.op(self.setter, "etype_add", {"name": bad})
        # in the master lists of the desk and the app, before "Other room"
        masters = self.Desk.with_user(self.setter).snapshot()["masters"]
        rows = {e["id"]: e for e in masters["etypes"]}
        self.assertEqual((rows[etype.id]["n"], rows[etype.id]["kind"], sorted(rows[etype.id]["tr"])), ("Walk-in wardrobe", "home", ["carp", "elec"]))
        self.assertEqual(rows[bare.id]["kind"], "any")
        names = [e["n"] for e in masters["etypes"]]
        self.assertLess(names.index("Walk-in wardrobe"), names.index("Other room"))
        # a room of that type at onboarding is of that type
        result = self.op(self.setter, "onboard", {
            "pid": "", "name": "Patel Villa", "kind": "home", "billedTo": "client", "principal": "s%s" % self.principal.id,
            "designers": [], "coords": [], "ents": [{"u": 1, "n": "Walk-in wardrobe", "ty": "Walk-in wardrobe", "id": ""}],
            "tr": {"elec": {"on": True, "ag": "a%s" % self.ag_elec.id, "by": 7}}, "ticks": [["1", "elec"]]})
        project = self.env["project.project"].browse(result["pid"])
        self.assertEqual(project.rvt_entity_ids.rvt_entity_type_id, etype)
