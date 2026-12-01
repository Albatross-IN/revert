from odoo.tests import tagged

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
