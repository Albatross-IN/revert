"""The app's side of messages: the language chosen in the app, and the push notification (Firebase Cloud Messaging).

A notification reaches a phone when the server has the service-account key of Revert's Firebase project
(system parameter ``rvt_api.fcm_service_account``: the JSON itself, or the path of the file that holds it).
It does not wait for WhatsApp: a person with the app is told on the phone even while WhatsApp sending is off.
A test copy of the database pushes only to the people whose mobile number is one of its test numbers, because
the copy carries the live phones' addresses. Messages leave after the change is saved, in the background, so an
action never waits for Google and a change that is rolled back never announces itself."""
import json
import logging
import os
import threading
import time

import jwt
import requests

from odoo import SUPERUSER_ID, api, models

from odoo.addons.rvt_notify.models.rvt_notify import e164

_logger = logging.getLogger(__name__)

KEY_PARAM = "rvt_api.fcm_service_account"
SWITCH_PARAM = "rvt_api.push_on"  # False stops every notification without removing the key

# which switch of the profile page silences which event
PREF_OF = {
    "drawing_released": "drawings", "drawing_client": "drawings", "drawing_approval_needed": "drawings", "drawing_question": "drawings",
    "mom_party_pdf": "points", "client_item": "points", "point_change": "points", "point_done": "points", "point_msg": "points",
    "bill_asked": "bills", "bill_returned": "bills", "bill_accepted": "bills", "bill_paid": "bills",
    "remind": "reminders", "point_due": "reminders",
    # Home › Action required: a card given to the person, and the morning it is due
    "act_given": "reminders", "act_due": "reminders",
}
# never on the notification bar: a sign-in code is for WhatsApp only; an invitation is for people without the app
NOT_PUSHED = ("otp", "invite")
# the app's notification channel (banner and sound) and its small white mark in the status bar
CHANNEL = "revert"
ICON = "ic_stat_revert"
COLOUR = "#E2A534"

_ACCESS = {}  # service account -> (Google access token, valid until): one sign-in an hour, not one per message
_ACCESS_LOCK = threading.Lock()


def _access_token(account):
    with _ACCESS_LOCK:
        hit = _ACCESS.get(account["client_email"])
        if hit and hit[1] > time.time() + 120:
            return hit[0]
    now = int(time.time())
    assertion = jwt.encode({
        "iss": account["client_email"], "scope": "https://www.googleapis.com/auth/firebase.messaging",
        "aud": account["token_uri"], "iat": now, "exp": now + 3600}, account["private_key"], algorithm="RS256")
    grant = requests.post(account["token_uri"], timeout=10, data={
        "grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer", "assertion": assertion})
    grant.raise_for_status()
    body = grant.json()
    with _ACCESS_LOCK:
        _ACCESS[account["client_email"]] = (body["access_token"], now + int(body.get("expires_in") or 3600))
    return body["access_token"]


def _dead(answer):
    """Google says this address is no use any more (the app was removed, or belongs to another project).
    Any other refusal (a bad message, Google busy) keeps the address."""
    if answer.status_code == 404:
        return True
    try:
        error = answer.json().get("error") or {}
    except ValueError:
        return False
    codes = {d.get("errorCode") for d in error.get("details") or [] if isinstance(d, dict)}
    if codes & {"UNREGISTERED", "SENDER_ID_MISMATCH"}:
        return True
    return "INVALID_ARGUMENT" in codes and "registration token" in (error.get("message") or "")


def fcm_send(account, tokens, title, body, data):
    """Send one notification to these phone addresses. Returns (how many Google accepted, the dead addresses)."""
    headers = {"Authorization": "Bearer %s" % _access_token(account)}
    url = "https://fcm.googleapis.com/v1/projects/%s/messages:send" % account["project_id"]
    data = {key: str(value) for key, value in (data or {}).items() if value not in (None, False, "")}
    sent, dead = 0, []
    for token in tokens:
        answer = requests.post(url, timeout=10, headers=headers, json={"message": {
            "token": token,
            "notification": {"title": title, "body": body},
            "data": data,
            "android": {"priority": "high", "notification": {"channel_id": CHANNEL, "icon": ICON, "color": COLOUR}},
            "apns": {"payload": {"aps": {"sound": "default"}}},
        }})
        if answer.status_code == 200:
            sent += 1
        elif _dead(answer):
            dead.append(token)
        else:
            _logger.warning("rvt_api: push refused (%s): %s", answer.status_code, answer.text[:300])
    return sent, dead


def _background(work):
    """Out of the request: the person's action never waits for Google. (Tests run the work at once.)"""
    threading.Thread(target=work, name="rvt-push", daemon=True).start()


def _forget(dbname, dead):
    """The phones no longer have the app: their addresses are dropped, in a transaction of their own."""
    from odoo.modules.registry import Registry
    with Registry(dbname).cursor() as cr:
        env = api.Environment(cr, SUPERUSER_ID, {})
        env["rvt.api.device"].search([("push_token", "in", dead)]).write({"push_token": False})


class RvtNotify(models.AbstractModel):
    _inherit = "rvt.notify"

    @api.model
    def _lang(self, partner):
        return partner.rvt_lang or partner.parent_id.rvt_lang or super()._lang(partner)

    @api.model
    def send(self, event, record, recipients, **values):
        sent = super().send(event, record, recipients, **values)
        if recipients and recipients._name == "res.partner" and event in PREF_OF:
            for partner in recipients.sudo():
                user = partner.user_ids[:1]
                if user:
                    self._push(user, event, self.render(event, record, partner, values), record)
        return sent

    # ---- when a notification may leave -------------------------------------
    @api.model
    def push_on(self):
        """The key of the Firebase project is set and the switch is not off."""
        return bool(self._fcm_account()) and self.env["ir.config_parameter"].sudo().get_bool(SWITCH_PARAM, True)

    @api.model
    def _push_allowed(self, user):
        """A test copy reaches only the people whose mobile number is one of its test numbers."""
        if not self.is_test_copy():
            return True
        return e164(user.sudo().partner_id.phone) in self.test_numbers()

    @api.model
    def _push(self, user, event, text, record):
        """A notification on the person's phones, unless they switched that kind off. Returns the number of phones."""
        if event in NOT_PUSHED or not self.push_on() or not self._push_allowed(user):
            return 0
        partner = user.sudo().partner_id
        pref = PREF_OF.get(event)
        if pref and not partner["rvt_push_%s" % pref]:
            return 0
        tokens = self.env["rvt.api.device"].sudo().search([("user_id", "=", user.id), ("push_token", "!=", False)]).mapped("push_token")
        if not tokens:
            return 0
        self._push_after_commit(tokens, "Revert", (text or "").split("\n")[0][:180], self._push_data(event, record))
        return len(tokens)

    @api.model
    def _push_data(self, event, record):
        """What the app needs to open the thing the notification is about."""
        data = {"event": event, "model": record._name if record else "", "id": str(record.id) if record else ""}
        if not record:
            return data
        rec = record.sudo()
        project = rec if rec._name == "project.project" else getattr(rec, "project_id", False)
        if project:
            data["pid"] = str(project.id)
        if rec._name == "rvt.point":
            data["pt"] = "pt%s" % rec.id
        elif rec._name == "mail.activity":
            data["act"] = "ac%s" % rec.id
        elif rec._name == "rvt.bill":
            data["bill"] = "b%s" % rec.id
        drawing = rec if rec._name == "rvt.drawing" else (
            rec.drawing_id if rec._name in ("rvt.drawing.receipt", "rvt.drawing.question") else False)
        if drawing:
            data["dwg"] = "d%s" % drawing.id
        return data

    # ---- Firebase Cloud Messaging (HTTP v1) --------------------------------
    @api.model
    def _fcm_account(self):
        """The service-account JSON, kept in the parameter itself or in a file the parameter names."""
        raw = (self.env["ir.config_parameter"].sudo().get_str(KEY_PARAM) or "").strip()
        if raw and not raw.startswith("{"):
            try:
                with open(os.path.expanduser(raw)) as file:
                    raw = file.read()
            except OSError:
                _logger.warning("rvt_api: the Firebase key file %s cannot be read", raw)
                return None
        try:
            account = json.loads(raw) if raw else None
        except ValueError:
            return None
        if not isinstance(account, dict) or not all(account.get(k) for k in ("client_email", "private_key", "token_uri", "project_id")):
            return None
        return account

    @api.model
    def _push_after_commit(self, tokens, title, body, data):
        account = self._fcm_account()
        dbname = self.env.cr.dbname

        def deliver():
            try:
                _sent, dead = fcm_send(account, tokens, title, body, data)
                if dead:
                    _forget(dbname, dead)
            except Exception:  # noqa: BLE001  (a notification must never break anything)
                _logger.exception("rvt_api: push failed")

        self.env.cr.postcommit.add(lambda: _background(deliver))

    @api.model
    def push_test(self, device):
        """A test notification to one phone, at once, through Google: does this phone get Revert's notifications?
        Allowed on a test copy too: it goes to the caller's own phone only."""
        account = self._fcm_account()
        if not account:
            return {"sent": False, "reason": self.env._("Notifications are not set up on the server yet.")}
        if not device.push_token:
            return {"sent": False, "reason": self.env._("This phone has not allowed notifications for Revert yet.")}
        try:
            sent, dead = fcm_send(account, [device.push_token], "Revert",
                                  self.env._("Test notification: this phone gets Revert's notifications."), {"event": "test"})
        except Exception:  # noqa: BLE001
            _logger.exception("rvt_api: test push failed")
            return {"sent": False, "reason": self.env._("Google could not be reached just now. Please try again.")}
        if dead:
            device.sudo().write({"push_token": False})
            return {"sent": False, "reason": self.env._("This phone's notification address is no longer valid. Open the app again.")}
        return {"sent": bool(sent)}
