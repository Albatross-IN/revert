from odoo.tests import new_test_user, tagged

from odoo.addons.rvt_project.tests.common import RvtCommon


@tagged("post_install", "-at_install")
class TestReviewLogin(RvtCommon):
    """30 Nov 2026: the app stores' reviewer signs in to the live database on a demonstration project.
    They see that project's people only: never the studio's other agencies (with their phone numbers),
    its team or its messages (a sign-in code among them)."""

    def setUp(self):
        super().setUp()
        self.project, _result = self.onboard()  # the studio's real work: five agencies, a whole team
        self.reviewer = new_test_user(self.env, "t_review", groups="rvt_base.group_rvt_coordinator", name="Play Review")
        self.demo, _result = self.onboard(
            name="DEMO · Play review", client_name="Demo Client (sample)", client_phone=False,
            principal_id=self.principal.id, designer_ids=[], coordinator_ids=[self.reviewer.id],
            trades=[{"trade_id": self.trade["elec"].id, "agency_id": self.ag_elec.id}])
        self.env["rvt.notify.log"].sudo().create({"event": "otp", "name": "Somebody", "phone": "+919825041120",
                                                  "text": "4821 is your Revert sign-in code.", "state": "held"})
        self.Desk = self.env["rvt.desk"]

    def snapshot(self, user):
        return self.Desk.with_user(user).snapshot()

    def test_a_reviewer_sees_only_the_people_of_their_project(self):
        before = self.snapshot(self.reviewer)
        self.assertGreater(len(before["agencies"]), 1, "an ordinary coordinator picks from every agency")
        self.env["ir.config_parameter"].sudo().set_str("rvt.review_logins", "someone, t_review")
        data = self.snapshot(self.reviewer)
        self.assertEqual([p["id"] for p in data["projects"]], [self.demo.id])
        self.assertEqual([a["id"] for a in data["agencies"]], ["a%s" % self.ag_elec.id])
        self.assertEqual({s["id"] for s in data["staff"]}, {"s%s" % self.principal.id, "s%s" % self.reviewer.id})
        self.assertFalse([w for w in data["wa"] if "sign-in code" in w["text"]])
        # nobody else is narrowed
        other = self.snapshot(self.coordinator)
        self.assertGreater(len(other["agencies"]), 1)
        self.assertTrue([w for w in other["wa"] if "sign-in code" in w["text"]])
