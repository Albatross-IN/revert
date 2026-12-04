from odoo.exceptions import AccessError, UserError
from odoo.tests import tagged

from odoo.addons.rvt_desk.models.rvt_desk_actions import join_note, split_note
from odoo.addons.rvt_project.tests.common import RvtCommon


@tagged("post_install", "-at_install")
class TestDeskActions(RvtCommon):
    """4 Dec 2026: Home › Action required: Keep-style cards made of the standard activities."""

    def setUp(self):
        super().setUp()
        self.Desk = self.env["rvt.desk"]
        self.project, _r = self.onboard()
        self.Activity = self.env["mail.activity"].with_context(active_test=False)

    def op(self, user, name, args):
        return self.Desk.with_user(user).op(name, args)

    def cards(self, user):
        return {c["id"]: c for c in self.Desk.with_user(user).snapshot()["acts"]}

    def card(self, ref):
        return self.Activity.browse(int(ref[2:]))

    def test_note_keeps_text_and_checklist(self):
        note = join_note("Call the tile vendor\nabout <grout>", [{"t": "Ask the rate", "on": True}, {"t": "Book a visit", "on": False}])
        self.assertIn('class="o_checklist"', note)
        self.assertIn("&lt;grout&gt;", note)
        self.assertEqual(split_note(note), ("Call the tile vendor\nabout <grout>",
                                            [{"t": "Ask the rate", "on": True}, {"t": "Book a visit", "on": False}]))
        # a checklist made in the back office's editor reads the same
        self.assertEqual(split_note('<p>Hi</p><ul class="o_checklist"><li class="o_checked">A</li><li>B</li></ul><p>after</p>'),
                         ("Hi\nafter", [{"t": "A", "on": True}, {"t": "B", "on": False}]))
        self.assertEqual(split_note(False), ("", []))

    def test_a_card_for_myself_about_a_site(self):
        made = self.op(self.coordinator, "act_save", {
            "t": "Choose the kitchen granite", "tx": "Client prefers black", "due": 2, "col": "sage", "pin": True,
            "ck": [{"t": "Get three samples", "on": False}, {"t": "", "on": True}], "link": {"k": "project", "id": self.project.id}})
        act = self.card(made["id"])
        self.assertEqual((act.user_id, act.create_uid, act.res_model, act.res_id, act.rvt_colour, act.date_deadline),
                         (self.coordinator, self.coordinator, "project.project", self.project.id, "sage", self.days(2)))
        self.assertEqual(act.activity_type_id, self.env.ref("mail.mail_activity_data_todo"))
        row = self.cards(self.coordinator)[made["id"]]
        self.assertEqual((row["t"], row["tx"], row["due"], row["col"], row["pin"], row["ty"], row["to"], row["by"]),
                         ("Choose the kitchen granite", "Client prefers black", 2, "sage", True, "todo",
                          "s%s" % self.coordinator.id, "s%s" % self.coordinator.id))
        self.assertEqual(row["ck"], [{"t": "Get three samples", "on": False}], "an empty line is not kept")
        self.assertEqual((row["link"]["k"], row["link"]["id"], row["link"]["pid"]), ("project", self.project.id, self.project.id))
        self.assertTrue(row["link"]["url"].endswith("/project/%s" % self.project.id))
        with self.assertRaises(UserError):
            self.op(self.coordinator, "act_save", {"t": " ", "tx": "", "ck": []})

    def test_given_to_someone_both_see_it_others_do_not(self):
        made = self.op(self.coordinator, "act_save", {"t": "Send the electrical layout", "to": "s%s" % self.designer.id, "due": 0,
                                                      "ty": "call"})
        act = self.card(made["id"])
        self.assertEqual((act.user_id, act.activity_type_id), (self.designer, self.env.ref("mail.mail_activity_data_call")))
        self.assertIn(made["id"], self.cards(self.designer))
        self.assertIn(made["id"], self.cards(self.coordinator), "the giver keeps seeing it")
        # only the one who made it changes it: what it says, its colour, deleting it
        self.assertEqual((self.cards(self.coordinator)[made["id"]]["ed"], self.cards(self.designer)[made["id"]]["ed"]), (True, False))
        for name, args in (("act_save", {"id": made["id"], "t": "Changed"}), ("act_colour", {"id": made["id"], "col": "rose"}),
                           ("act_delete", {"id": made["id"]})):
            with self.assertRaises(AccessError, msg=name):
                self.op(self.designer, name, args)
        self.assertEqual((act.summary, act.rvt_colour), ("Send the electrical layout", False))
        self.assertNotIn(made["id"], self.cards(self.outsider))
        with self.assertRaises(AccessError):
            self.op(self.outsider, "act_done", {"id": made["id"]})
        # the checklist is ticked by either of them, at once
        self.op(self.coordinator, "act_save", {"id": made["id"], "t": "Send the electrical layout", "to": "s%s" % self.designer.id,
                                               "due": 1, "ty": "call", "ck": [{"t": "Rev 2", "on": False}, {"t": "Rev 3", "on": False}]})
        self.op(self.designer, "act_check", {"id": made["id"], "i": 1, "on": True})
        self.assertEqual(split_note(act.note)[1], [{"t": "Rev 2", "on": False}, {"t": "Rev 3", "on": True}])
        # the pin is each person's own
        self.op(self.designer, "act_pin", {"id": made["id"], "on": True})
        self.assertTrue(self.cards(self.designer)[made["id"]]["pin"])
        self.assertFalse(self.cards(self.coordinator)[made["id"]]["pin"])
        # done, with a note: kept in Done; opened again
        self.op(self.designer, "act_done", {"id": made["id"], "fb": "Sent on WhatsApp"})
        self.assertFalse(act.active)
        row = self.cards(self.coordinator)[made["id"]]
        self.assertEqual((row["done"], row["doneOn"], row["fb"]), (True, 0, "Sent on WhatsApp"))
        self.assertTrue(act.rvt_done_at)
        self.assertRegex(row["doneT"], r"^\d{1,2}:\d\d [ap]m$", "the time it was done")
        self.assertRegex(row["atT"], r"^\d{1,2}:\d\d [ap]m$", "the time it was made")
        self.op(self.coordinator, "act_reopen", {"id": made["id"]})
        self.assertTrue(act.active)
        self.assertFalse(act.rvt_done_at)
        self.assertEqual(self.cards(self.coordinator)[made["id"]]["doneT"], "")
        self.assertFalse(self.cards(self.designer)[made["id"]]["done"])
        self.op(self.coordinator, "act_delete", {"id": made["id"]})
        self.assertFalse(act.exists())

    def test_what_a_card_may_be_about(self):
        hidden = self.Project.create({"name": "Not on my team"})
        self.assertFalse(self.Desk.with_user(self.designer)._visible_projects(hidden))
        with self.assertRaises(UserError, msg="a site the person does not see"):
            self.op(self.designer, "act_save", {"t": "x", "link": {"k": "project", "id": hidden.id}})
        with self.assertRaises(UserError, msg="only staff are given cards"):
            self.op(self.coordinator, "act_save", {"t": "x", "to": "s%s" % self.agency_user.id})
        agency = self.op(self.coordinator, "act_save", {"t": "Ask Jay Electric for the bill", "link": {"k": "agency", "id": "a%s" % self.ag_elec.id}})
        row = self.cards(self.coordinator)[agency["id"]]
        self.assertEqual((row["link"]["k"], row["link"]["id"], row["link"]["n"]), ("agency", "a%s" % self.ag_elec.id, "Jay Electric"))
        self.assertTrue(row["link"]["url"].endswith("/contacts/%s" % self.ag_elec.id))
        client = self.project.rvt_client_id
        made = self.op(self.coordinator, "act_save", {"t": "Call the client", "link": {"k": "client", "id": client.id}})
        self.assertEqual(self.cards(self.coordinator)[made["id"]]["link"]["k"], "client")
        drawing = self.env["rvt.drawing"].search([("project_id", "=", self.project.id)], limit=1)
        if drawing:
            made = self.op(self.coordinator, "act_save", {"t": "Check the sheet", "link": {"k": "drawing", "id": "d%s" % drawing.id}})
            self.assertEqual(self.cards(self.coordinator)[made["id"]]["link"]["id"], "d%s" % drawing.id)

    def test_activities_from_the_back_office_are_not_cards(self):
        """Owner, 4 Dec 2026: "keep the MOM flow as it is, where it was": no MOM, no other back-office activity."""
        task = self.env["project.task"].create({"name": "MoM", "project_id": self.project.id})
        todo = self.Activity.with_user(self.coordinator).sudo().create({  # a to-do of the MOM flow, in the back office
            "res_model_id": self.env["ir.model"]._get_id("project.task"), "res_id": task.id,
            "user_id": self.designer.id, "activity_type_id": self.env.ref("mail.mail_activity_data_todo").id,
            "summary": "Minutes of meeting", "date_deadline": self.days(-1)})
        mom = self.Activity.create({"res_model_id": self.env["ir.model"]._get_id("project.task"), "res_id": task.id,
                                    "user_id": self.designer.id, "date_deadline": self.days(0),
                                    "activity_type_id": self.env["mail.activity.type"].create({"name": "MOM"}).id})
        for user in (self.designer, self.coordinator, self.principal):
            rows = self.cards(user)
            self.assertNotIn("ac%s" % todo.id, rows)
            self.assertNotIn("ac%s" % mom.id, rows)
        for name, args in (("act_done", {"id": "ac%s" % todo.id}), ("act_pin", {"id": "ac%s" % todo.id, "on": True}),
                           ("act_save", {"id": "ac%s" % todo.id, "t": "x"})):
            with self.assertRaises(UserError, msg=name):
                self.op(self.coordinator, name, args)
        self.assertTrue(todo.active)
        self.assertEqual(todo.summary, "Minutes of meeting")
        made = self.op(self.designer, "act_save", {"t": "Mine"})
        self.assertTrue(self.card(made["id"]).rvt_card)

    def test_whoever_sees_every_project_follows_everyone(self):
        self.assertIn("allprojects", self.principal.rvt_access())
        self.assertNotIn("allprojects", self.designer2.rvt_access())
        made = self.op(self.coordinator, "act_save", {"t": "Check the lift drawing", "to": "s%s" % self.designer.id, "due": 1})
        mine = self.op(self.designer, "act_save", {"t": "Designer's own note"})
        rows = self.cards(self.principal)
        self.assertIn(made["id"], rows)
        self.assertIn(mine["id"], rows)
        self.assertEqual((rows[made["id"]]["to"], rows[made["id"]]["by"], rows[made["id"]]["ed"]),
                         ("s%s" % self.designer.id, "s%s" % self.coordinator.id, False))
        self.assertNotIn(mine["id"], self.cards(self.designer2), "the others still see only their own")
        # following is reading: the principal pins it for themselves, but does not do or change it
        self.op(self.principal, "act_pin", {"id": made["id"], "on": True})
        self.assertTrue(self.cards(self.principal)[made["id"]]["pin"])
        self.assertFalse(self.cards(self.designer)[made["id"]]["pin"])
        for name, args in (("act_done", {"id": made["id"]}), ("act_check", {"id": made["id"], "i": 0, "on": True}),
                           ("act_save", {"id": made["id"], "t": "x"})):
            with self.assertRaises(AccessError, msg=name):
                self.op(self.principal, name, args)
        with self.assertRaises(AccessError):
            self.op(self.designer2, "act_pin", {"id": mine["id"], "on": True})

    def test_done_and_reschedule(self):
        made = self.op(self.coordinator, "act_save", {
            "t": "Chase the glass vendor", "to": "s%s" % self.designer.id, "due": 0, "ty": "call", "col": "sky",
            "ck": [{"t": "Rate", "on": True}, {"t": "Date", "on": False}], "link": {"k": "project", "id": self.project.id}})
        act = self.card(made["id"])
        self.op(self.designer, "act_pin", {"id": made["id"], "on": True})
        done = self.op(self.designer, "act_done", {"id": made["id"], "fb": "Rate agreed, date not yet", "nx": 2})
        self.assertFalse(act.active)
        self.assertEqual(act.feedback, "Rate agreed, date not yet")
        again = self.card(done["next"])
        self.assertEqual((again.summary, again.note, again.activity_type_id, again.user_id, again.create_uid, again.res_model,
                          again.res_id, again.date_deadline, again.rvt_colour, again.rvt_pin_ids, again.active),
                         ("Chase the glass vendor", act.note, act.activity_type_id, self.designer, self.coordinator,
                          "project.project", self.project.id, self.days(2), "sky", self.designer, True))
        self.assertTrue(again.rvt_card)
        rows = self.cards(self.coordinator)
        self.assertTrue(rows[made["id"]]["done"])
        self.assertEqual((rows[done["next"]]["due"], rows[done["next"]]["ed"]), (2, True), "still the giver's to change")
        self.assertFalse(self.cards(self.designer)[done["next"]]["ed"])
        # plain Done makes nothing new; a card that is done already stays as it is
        before = self.Activity.search_count([])
        self.op(self.designer, "act_done", {"id": done["next"], "fb": "", "nx": None})
        self.op(self.designer, "act_done", {"id": done["next"], "nx": 1})
        self.assertEqual(self.Activity.search_count([]), before)
        with self.assertRaises(UserError):
            self.op(self.coordinator, "act_done", {"id": self.op(self.coordinator, "act_save", {"t": "x"})["id"], "nx": "soon"})

    def test_cron_due_today_runs(self):
        self.op(self.coordinator, "act_save", {"t": "Due today", "to": "s%s" % self.designer.id, "due": 0})
        self.Desk._cron_act_due()  # without a Firebase key nothing leaves; it must not fail
