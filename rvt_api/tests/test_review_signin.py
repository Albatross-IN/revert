from odoo.exceptions import AccessDenied
from odoo.tests import new_test_user, tagged

from .common import ApiCase


@tagged("post_install", "-at_install")
class TestReviewSignIn(ApiCase):
    """1 Dec 2026: the app stores' reviewers sign in as the demonstration agency and client with a fixed code,
    on the live database, and nothing is ever sent to their numbers."""

    def setUp(self):
        super().setUp()
        ICP = self.env["ir.config_parameter"].sudo()
        ICP.set_bool("database.is_neutralized", False)  # the live database's rules: no code in the answer
        ICP.set_str("rvt.review_phones", self.elec_phone)
        ICP.set_str("rvt.review_code", "2580")

    def test_a_reviewer_number_signs_in_with_the_fixed_code(self):
        Log = self.env["rvt.notify.log"].sudo()
        before = Log.search([], order="id desc", limit=1).id
        asked = self.post("/auth/otp/request", {"phone": self.elec_phone})
        self.assertEqual(asked.status_code, 200, asked.text)
        self.assertEqual(asked.json(), {"sent": True, "expires_in": 600, "role": "agency"})
        self.assertNotIn("test_code", asked.json())
        logs = Log.search([("event", "=", "otp"), ("id", ">", before)])
        self.assertFalse(logs, "nothing is sent, not even tried")
        wrong = self.post("/auth/otp/verify", {"phone": self.elec_phone, "code": "1111", "device": {"uid": "g1"}})
        self.assertEqual(wrong.status_code, 401)
        right = self.post("/auth/otp/verify", {"phone": self.elec_phone, "code": "2580", "device": {"uid": "g1"}})
        self.assertEqual(right.status_code, 200, right.text)
        self.assertEqual(right.json()["me"]["role"], "agency")
        # again and again: a reviewer may come back any number of times
        for _i in range(7):
            self.assertEqual(self.post("/auth/otp/request", {"phone": self.elec_phone}).status_code, 200)

    def test_nothing_is_ever_sent_to_a_reviewer_number(self):
        self.env["ir.config_parameter"].sudo().set_bool("rvt.notify_sending_on", True)
        Notify = self.env["rvt.notify"]
        self.assertTrue(Notify._held_reason("+91" + self.elec_phone.replace(" ", "")))
        self.assertEqual(Notify.send("remind", self.project, self.elec_person, text="Please finish"), 0)
        log = self.env["rvt.notify.log"].sudo().search([("event", "=", "remind"), ("partner_id", "=", self.elec_person.id)])
        self.assertEqual(log.state, "held")

    def test_other_numbers_are_as_before(self):
        self.assertIsNone(self.env["rvt.notify"].review_code("+91" + self.carp_phone.replace(" ", "")))
        self.env["ir.config_parameter"].sudo().set_str("rvt.review_code", "25")  # not four digits: switched off
        self.assertIsNone(self.env["rvt.notify"].review_code("+91" + self.elec_phone.replace(" ", "")))


@tagged("post_install", "-at_install")
class TestStoreReviewer(ApiCase):
    """1 Dec 2026: a store reviewer's staff sign-in reaches only its own project (even a project not set up yet is
    out of its reach, which other staff see) and works only in the app."""

    def setUp(self):
        super().setUp()
        self.reviewer = new_test_user(self.env, "t_storereview", groups="rvt_base.group_rvt_coordinator,rvt_base.group_rvt_store_review",
                                      name="Store Review", password="Review-Revert-2585")
        self.demo, _r = self.onboard(name="DEMO", client_name="Demo client", client_phone=False, designer_ids=[],
                                     coordinator_ids=[self.reviewer.id],
                                     trades=[{"trade_id": self.trade["elec"].id, "agency_id": self.ag_elec.id}])
        self.not_set_up = self.env["project.project"].sudo().create({"name": "A real site, not set up yet"})

    def test_only_its_own_project(self):
        Project = self.env["project.project"]
        mine = Project.with_user(self.reviewer).search([("id", "in", [self.demo.id, self.project.id, self.not_set_up.id])])
        self.assertEqual(mine, self.demo)
        self.assertIn(self.not_set_up, Project.with_user(self.designer).search([("id", "=", self.not_set_up.id)]),
                      "other staff still see a project not set up yet")
        token = self.post("/auth/login", {"login": "t_storereview", "password": "Review-Revert-2585",
                                          "device": {"uid": "g1"}}).json()["access_token"]
        self.assertEqual(self.get("/projects/%s/picture" % self.not_set_up.id, token).status_code, 403)
        self.assertNotEqual(self.post("/visits", {"project_id": self.not_set_up.id}, token).status_code, 200)
        self.assertFalse(self.env["rvt.visit"].sudo().search([("project_id", "=", self.not_set_up.id)]))

    def test_the_app_only(self):
        answer = self.post("/auth/login", {"login": "t_storereview", "password": "Review-Revert-2585", "device": {"uid": "g1"}})
        self.assertEqual(answer.status_code, 200, answer.text)
        with self.assertRaises(AccessDenied):
            self.authenticate("t_storereview", "Review-Revert-2585")  # the web window
        self.authenticate(self.coordinator.login, "revert-test-pw-1")  # anybody else as before


@tagged("post_install", "-at_install")
class TestArchivedAgencySignIn(ApiCase):
    """3 Dec 2026: an agency archived in Setup › Agencies signs in no more; restored, it does again."""

    def test_archived_agency(self):
        self.env["ir.config_parameter"].sudo().set_bool("database.is_neutralized", True)  # the code is in the answer
        self.assertEqual(self.post("/auth/otp/request", {"phone": self.elec_phone}).status_code, 200)
        self.ag_elec.sudo().active = False
        self.assertEqual(self.post("/auth/otp/request", {"phone": self.elec_phone}).status_code, 404)
        self.ag_elec.sudo().active = True
        self.assertEqual(self.post("/auth/otp/request", {"phone": self.elec_phone}).status_code, 200)
