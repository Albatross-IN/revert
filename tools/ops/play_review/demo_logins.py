"""The store reviewers' agency and client sign-ins (1 Dec 2026), on top of demo_site.py.

Agencies and clients sign in with their mobile number and a code sent on WhatsApp, which a store reviewer cannot
receive. This gives the demonstration agency's person and the demonstration client contact invented numbers, lists
them in rvt.review_phones with one fixed code (rvt.review_code): asking for a code for these numbers sends nothing,
and the fixed code signs them in. Nothing is ever sent to these numbers (rvt.notify holds them on every database).
It also adds what an agency and a client look at: a bill asked of the agency, a drawing waiting for the client's
approval and an item waiting for the client.

    REVIEW_AGENCY_PHONE=9000000001 REVIEW_CLIENT_PHONE=9000000002 REVIEW_CODE=2580 REVIEW_STAFF_PW_FILE=<file> \
        odoo-bin shell -c <conf> -d <db> --no-http < tools/ops/play_review/demo_logins.py

It runs once: when the client drawing is there it stops.
"""
import base64
import io
import os
from datetime import timedelta

from reportlab.lib.pagesizes import A3, landscape
from reportlab.pdfgen import canvas

from odoo.addons.rvt_notify.models.rvt_notify import e164

PROJECT = "Sample Residence (demo)"
agency_phone, client_phone, code = (os.environ["REVIEW_AGENCY_PHONE"], os.environ["REVIEW_CLIENT_PHONE"],
                                    os.environ["REVIEW_CODE"])
assert len(code) == 4 and code.isdigit()
numbers = [e164(agency_phone), e164(client_phone)]
assert all(numbers), numbers

project = env["project.project"].sudo().search([("name", "=", PROJECT)])
reviewer = env["res.users"].sudo().search([("login", "=", "playreview")])
assert len(project) == 1 and len(reviewer) == 1, "run demo_site.py first"
# a second temporary staff sign-in for the reviewers, with a password that is easy to type (no look-alike letters);
# like playreview it sees only the demonstration project, and it is archived with it after publishing
STAFF_LOGIN = "storereview"
ICP = env["ir.config_parameter"].sudo()
if not env["res.users"].sudo().with_context(active_test=False).search([("login", "=", STAFF_LOGIN)]):
    staff_pw = open(os.environ["REVIEW_STAFF_PW_FILE"]).read().strip()
    assert len(staff_pw) >= 12
    staff = env["res.users"].sudo().with_context(no_reset_password=True).create({
        "name": "Store Review (demo)", "login": STAFF_LOGIN, "password": staff_pw,
        "group_ids": [(4, env.ref("base.group_user").id), (4, env.ref("rvt_base.group_rvt_coordinator").id),
                      (4, env.ref("rvt_base.group_rvt_store_review").id)],
    })
    keep = {"grid", "drawings", "mom"}
    staff.with_context(rvt_access_by_hand=True).write({"group_ids": [
        (4, g.id) if key in keep else (3, g.id) for key, g in env["res.users"]._rvt_access_groups().items()]})
    assert staff.rvt_access() == keep
    project.rvt_coordinator_ids = [(4, staff.id)]
    logins = [x.strip() for x in ICP.get_str("rvt.review_logins", "").split(",") if x.strip()]
    ICP.set_str("rvt.review_logins", ",".join(logins + [STAFF_LOGIN]))
    env.cr.commit()
    print("temporary staff sign-in %s made (id %s)" % (STAFF_LOGIN, staff.id))

Drawing = env["rvt.drawing"].with_user(reviewer).sudo()
if Drawing.search([("project_id", "=", project.id), ("code", "=", "KE-01")]):
    raise SystemExit("The review sign-ins are there already: nothing more done.")

# nobody else may stand on these numbers: a real contact with one of them would be signed in instead
Partner = env["res.partner"].sudo().with_context(active_test=False)
taken = Partner.search([("phone", "!=", False)]).filtered(lambda p: e164(p.phone) in numbers)
assert not taken, "these numbers belong to someone already: %s" % taken.mapped("name")

elec = Partner.search([("name", "=", "Sample Electricals (demo)"), ("rvt_is_agency", "=", True)])
person = elec.child_ids[:1]
client_contact = project.rvt_client_contact_ids[:1] or project.rvt_client_id
assert person and client_contact
person.phone = agency_phone
client_contact.phone = client_phone
if client_contact not in project.rvt_client_contact_ids:
    project.rvt_client_contact_ids = [(4, client_contact.id)]
ICP.set_str("rvt.review_phones", ",".join(numbers))
ICP.set_str("rvt.review_code", code)

today = env["rvt.config"].today()


def pdf(title, sheet):
    out = io.BytesIO()
    page = canvas.Canvas(out, pagesize=landscape(A3))
    w, h = landscape(A3)
    page.setLineWidth(2)
    page.rect(30, 30, w - 60, h - 60)
    page.setLineWidth(1.4)
    for i, (name, bw) in enumerate([("Tall unit", 300), ("Hob and chimney", 420), ("Sink", 320), ("Fridge", 240)]):
        x = 80 + sum(b for _n, b in [("Tall unit", 300), ("Hob and chimney", 420), ("Sink", 320), ("Fridge", 240)][:i])
        page.rect(x, 160, bw, 420)
        page.setFont("Helvetica", 15)
        page.drawString(x + 14, 550, name)
    page.rect(w - 330, 30, 300, 120)
    page.setFont("Helvetica-Bold", 16)
    page.drawString(w - 315, 120, title)
    page.setFont("Helvetica", 12)
    page.drawString(w - 315, 98, "Sheet %s   Rev 1" % sheet)
    page.drawString(w - 315, 78, "SAMPLE DRAWING - for the app review only")
    page.drawString(w - 315, 58, PROJECT)
    page.showPage()
    page.save()
    return base64.b64encode(out.getvalue()).decode()


# the client: a drawing waiting for their go-ahead, and an item waiting for them
drawing = Drawing.create({"project_id": project.id, "code": "KE-01", "name": "Kitchen elevation", "designer_id": reviewer.id,
                          "due_date": today, "for_client": True, "needs_client_approval": True})
drawing.action_send_for_approval(pdf("Kitchen elevation", "KE-01"), "KE-01.pdf", "Sample drawing for the client")
if drawing.state == "awaiting_approval":
    drawing.action_approve()
drawing.action_release([], client=True)
Point = env["rvt.point"].with_user(reviewer).sudo()
point = Point.browse(Point.rvt_add([{
    "project_id": project.id, "for_kind": "client", "text": "Choose the kitchen counter colour (sample)",
    "due_date": today + timedelta(days=3)}]))
if "client_confirmed" in point._fields and not point.client_confirmed:
    point.action_confirm()

# the agency: a bill asked of it
bill = env["rvt.bill"].sudo().rvt_ask(project.id, elec.id, "Electrical work, first running bill (sample)", "elec")
if "asked_by_id" in bill._fields:
    bill.asked_by_id = reviewer.id
env["rvt.notify.log"].sudo().search([("project_id", "=", project.id), ("sent_by_id", "in", (env.ref("base.user_root") | env.ref("base.user_admin")).ids)]).write(
    {"sent_by_id": reviewer.id})
env.cr.commit()
print("review sign-ins: agency %s (%s), client %s (%s), code set; client drawing %s, client point %s, bill %s" % (
    person.name, numbers[0], client_contact.name, numbers[1], drawing.id, point.ids, bill.id))
