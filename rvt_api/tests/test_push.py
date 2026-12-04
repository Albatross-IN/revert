import json
import os
import tempfile
from unittest.mock import patch

from odoo.tests import tagged

from odoo.addons.rvt_api.models import rvt_notify as push

from .common import ApiCase

ACCOUNT = json.dumps({
    "type": "service_account", "project_id": "revert-test", "client_email": "push@revert-test.iam.gserviceaccount.com",
    "private_key": "not used: Google is not called in a test", "token_uri": "https://oauth2.googleapis.com/token"})


class Answer:
    def __init__(self, status, body):
        self.status_code, self._body = status, body

    def json(self):
        return self._body


@tagged("post_install", "-at_install")
class TestPush(ApiCase):
    """30 Nov 2026: notifications on the phone through Revert's Firebase project."""

    def setUp(self):
        super().setUp()
        ICP = self.env["ir.config_parameter"].sudo()
        ICP.set_bool("database.is_neutralized", False)  # the live database's rules
        ICP.set_bool("rvt.notify_sending_on", False)  # WhatsApp off, as on the live database today
        ICP.set_str(push.KEY_PARAM, ACCOUNT)
        self.sent, self.forgotten = [], []

        def fake_send(account, tokens, title, body, data):
            self.sent.append({"tokens": list(tokens), "title": title, "body": body, "data": data})
            return len(tokens), [t for t in tokens if t.startswith("dead")]

        for name, fake in (("fcm_send", fake_send), ("_background", lambda work: work()),
                           ("_forget", lambda dbname, dead: self.forgotten.extend(dead))):
            patcher = patch.object(push, name, side_effect=fake)
            patcher.start()
            self.addCleanup(patcher.stop)
        self.Notify = self.env["rvt.notify"]
        got = self.env["rvt.desk"].with_user(self.coordinator).op("add_point", {
            "pid": self.project.id, "kind": "agency", "party": "a%s" % self.ag_elec.id, "text": "Fix the kitchen light",
            "e": "e%s" % self.kitchen.id, "due": 3})
        self.point = self.env["rvt.point"].browse(int(str(got["id"]).lstrip("pt")))

    def device(self, user, token, uid="phone-1"):
        return self.env["rvt.api.device"].sudo().create({"user_id": user.id, "uid": uid, "push_token": token})

    def deliver(self):
        """What happens after the change is saved."""
        self.env.cr.postcommit.run()

    def test_staff_get_it_on_the_phone_while_whatsapp_is_off(self):
        self.device(self.coordinator, "tok-coordinator")
        self.Notify.send("point_msg", self.point, self.coordinator, by="Jaybhai", msg="a photo")
        self.assertFalse(self.sent, "nothing leaves before the change is saved")
        self.deliver()
        self.assertEqual(len(self.sent), 1)
        push_ = self.sent[0]
        self.assertEqual((push_["tokens"], push_["title"]), (["tok-coordinator"], "Revert"))
        self.assertIn("point %s" % self.point.number, push_["body"])
        self.assertEqual({k: push_["data"][k] for k in ("event", "pt", "pid")},
                         {"event": "point_msg", "pt": "pt%s" % self.point.id, "pid": str(self.project.id)})

    def test_action_required_cards(self):
        """4 Dec 2026: a card given to someone reaches their phone at once, and again the morning it is due."""
        self.device(self.designer, "tok-designer")
        self.device(self.coordinator, "tok-coordinator", uid="phone-2")
        Desk = self.env["rvt.desk"]
        made = Desk.with_user(self.coordinator).op("act_save", {"t": "Send the ceiling detail", "to": "s%s" % self.designer.id, "due": 0})
        Desk.with_user(self.coordinator).op("act_save", {"t": "My own", "due": 0})
        self.deliver()
        self.assertEqual([p["tokens"] for p in self.sent], [["tok-designer"]], "a card for oneself is no message")
        self.assertIn("gave you: Send the ceiling detail", self.sent[0]["body"])
        self.assertEqual({k: self.sent[0]["data"][k] for k in ("event", "act")}, {"event": "act_given", "act": made["id"]})
        self.sent.clear()
        Desk._cron_act_due()
        self.deliver()
        self.assertEqual(sorted(p["tokens"][0] for p in self.sent), ["tok-coordinator", "tok-designer"])
        self.assertTrue(all(p["body"].startswith("Due today: ") for p in self.sent))
        # the person's "Reminders" switch silences both
        self.sent.clear()
        self.designer.partner_id.sudo().rvt_push_reminders = False
        Desk.with_user(self.coordinator).op("act_save", {"t": "Another", "to": "s%s" % self.designer.id, "due": 1})
        self.deliver()
        self.assertFalse(self.sent)

    def test_an_agency_person_with_the_app(self):
        ICP = self.env["ir.config_parameter"].sudo()
        ICP.set_bool("database.is_neutralized", True)  # a test copy hands out the sign-in code in its answer
        self.otp(self.elec_phone)
        ICP.set_bool("database.is_neutralized", False)
        device = self.env["rvt.api.device"].sudo().search([("user_id.partner_id", "=", self.elec_person.id)])
        self.assertEqual(len(device), 1)
        device._rvt_set_token("tok-agency")
        self.Notify.send("point_due", self.point, self.elec_person, date="3 Dec")
        self.deliver()
        self.assertEqual([p["tokens"] for p in self.sent], [["tok-agency"]])
        self.assertIn("Fix the kitchen light", self.sent[0]["body"])
        log = self.env["rvt.notify.log"].sudo().search([("event", "=", "point_due"), ("partner_id", "=", self.elec_person.id)])
        self.assertEqual(log.state, "held", "WhatsApp stays held while sending is off; the phone is told anyway")
        # the person's own switch
        self.sent.clear()
        self.elec_person.sudo().rvt_push_reminders = False
        self.Notify.send("point_due", self.point, self.elec_person, date="3 Dec")
        self.deliver()
        self.assertFalse(self.sent)
        # a sign-in code is never a notification
        self.Notify.send("otp", None, self.elec_person, code="1234")
        self.deliver()
        self.assertFalse(self.sent)

    def test_nothing_without_the_key_or_with_the_switch_off(self):
        self.device(self.coordinator, "tok-coordinator")
        ICP = self.env["ir.config_parameter"].sudo()
        ICP.set_bool(push.SWITCH_PARAM, False)
        self.Notify.send("point_msg", self.point, self.coordinator, by="Jaybhai", msg="hello")
        ICP.set_bool(push.SWITCH_PARAM, True)
        ICP.set_str(push.KEY_PARAM, False)
        self.Notify.send("point_msg", self.point, self.coordinator, by="Jaybhai", msg="hello")
        self.deliver()
        self.assertFalse(self.sent)

    def test_the_key_may_be_a_file(self):
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as file:
            file.write(ACCOUNT)
        self.addCleanup(os.unlink, file.name)
        self.env["ir.config_parameter"].sudo().set_str(push.KEY_PARAM, file.name)
        self.assertEqual(self.Notify._fcm_account()["project_id"], "revert-test")
        self.env["ir.config_parameter"].sudo().set_str(push.KEY_PARAM, "/nowhere/key.json")
        self.assertIsNone(self.Notify._fcm_account())
        self.assertFalse(self.Notify.push_on())

    def test_a_test_copy_pushes_only_to_its_test_numbers(self):
        """A copy of the live database carries the live phones' addresses: they must never hear from it."""
        ICP = self.env["ir.config_parameter"].sudo()
        ICP.set_bool("database.is_neutralized", True)
        self.coordinator.partner_id.phone = "98111 22233"
        self.device(self.coordinator, "tok-coordinator")
        self.Notify.send("point_msg", self.point, self.coordinator, by="Jaybhai", msg="hello")
        self.deliver()
        self.assertFalse(self.sent)
        ICP.set_str("rvt.notify_test_numbers", "98111 22233")
        self.Notify.send("point_msg", self.point, self.coordinator, by="Jaybhai", msg="hello")
        self.deliver()
        self.assertEqual([p["tokens"] for p in self.sent], [["tok-coordinator"]])

    def test_one_phone_is_one_person(self):
        first = self.device(self.coordinator, "tok-shared", uid="phone-a")
        second = self.device(self.designer, False, uid="phone-a")
        second._rvt_set_token("tok-shared")
        self.assertEqual((first.push_token, second.push_token), (False, "tok-shared"),
                         "the last person who signed in on the phone gets its notifications")
        # through the API
        token = self.token(self.principal)
        answer = self.post("/me/device", {"push_token": "tok-shared"}, token)
        self.assertEqual(answer.status_code, 200, answer.text)
        self.assertEqual((answer.json()["push"], answer.json()["has_token"]), (True, True))
        self.assertFalse(second.push_token)
        me = self.get("/me", token).json()
        self.assertEqual(me["push"], {"on": True, "this": True})
        # signing out ends its notifications
        self.post("/auth/logout", {}, token)
        self.assertFalse(self.env["rvt.api.device"].sudo().search([("push_token", "=", "tok-shared")]))

    def test_a_phone_without_the_app_is_forgotten(self):
        self.device(self.coordinator, "dead-token")
        self.Notify.send("point_msg", self.point, self.coordinator, by="Jaybhai", msg="hello")
        self.deliver()
        self.assertEqual(self.forgotten, ["dead-token"])

    def test_which_refusals_mean_the_app_is_gone(self):
        def refusal(status, code, message=""):
            return Answer(status, {"error": {"message": message, "details": [{"errorCode": code}]}})
        self.assertTrue(push._dead(refusal(404, "UNREGISTERED")))
        self.assertTrue(push._dead(refusal(403, "SENDER_ID_MISMATCH")))
        self.assertTrue(push._dead(refusal(400, "INVALID_ARGUMENT", "The registration token is not a valid FCM registration token")))
        self.assertFalse(push._dead(refusal(400, "INVALID_ARGUMENT", "Invalid value at 'message.data'")), "a bad message keeps the phone")
        self.assertFalse(push._dead(refusal(503, "UNAVAILABLE")))
        self.assertFalse(push._dead(refusal(429, "QUOTA_EXCEEDED")))

    def test_a_test_notification_from_the_profile(self):
        token = self.token(self.coordinator)
        answer = self.post("/me/device/test", {}, token)
        self.assertEqual(answer.json()["sent"], False, "no address from this phone yet")
        self.post("/me/device", {"push_token": "tok-mine"}, token)
        answer = self.post("/me/device/test", {}, token)
        self.assertEqual(answer.json(), {"sent": True})
        self.assertEqual(self.sent[-1]["tokens"], ["tok-mine"])
