"""The app stores' review project (30 Nov 2026), on the live database.

Google's reviewer must sign in to the app; the live database is the only one and holds the studio's real projects.
This makes ONE invented project and a reviewer login that sees only it (rvt.review_logins narrows the agencies,
team and messages the reviewer is shown). Everything is invented and marked "(sample)"; nobody in it has a phone
number, so nothing it does can message a real person. It runs once: when the project exists it stops.

    REVIEW_PW_FILE=/path/to/password-file  odoo-bin shell -c <conf> -d <db> --no-http < tools/ops/play_review/demo_site.py

The password is read from the file (never from the command line). Remove the project and the login with
tools/ops/play_review/remove_demo_site.py when the store no longer needs them.
"""
import base64
import io
import os
from datetime import timedelta

from PIL import Image, ImageDraw
from reportlab.lib.pagesizes import A3, landscape
from reportlab.pdfgen import canvas

LOGIN = "playreview"
PROJECT = "Sample Residence (demo)"

Project = env["project.project"].sudo()
if Project.with_context(active_test=False).search([("name", "=", PROJECT)]):
    raise SystemExit("The review project is there already: nothing done.")
password = open(os.environ["REVIEW_PW_FILE"]).read().strip()
assert len(password) >= 16, "a long password, please"

today = env["rvt.config"].today()
day = lambda n: today + timedelta(days=n)
trade = {t.code: t for t in env["rvt.trade"].sudo().search([])}
ref = env.ref


def pdf(title, sheet, rooms):
    """A plain sample drawing: rooms as boxes, a title block that says what it is."""
    out = io.BytesIO()
    page = canvas.Canvas(out, pagesize=landscape(A3))
    w, h = landscape(A3)
    page.setLineWidth(2)
    page.rect(30, 30, w - 60, h - 60)
    x, y = 70, 120
    for name, rw, rh in rooms:
        page.setLineWidth(1.4)
        page.rect(x, y, rw, rh)
        page.setFont("Helvetica", 14)
        page.drawString(x + 12, y + rh - 26, name)
        x += rw
        if x > w - 360:
            x, y = 70, y + rh
    page.setLineWidth(1)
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


def photo(text):
    """A plain sample photo."""
    img = Image.new("RGB", (1280, 960), (214, 205, 190))
    draw = ImageDraw.Draw(img)
    for i in range(0, 1280, 64):
        draw.line([(i, 0), (i, 960)], fill=(200, 190, 174), width=2)
    draw.rectangle([380, 300, 900, 660], outline=(120, 104, 84), width=8)
    draw.text((420, 680), text, fill=(70, 60, 50))
    out = io.BytesIO()
    img.save(out, "JPEG", quality=80)
    return base64.b64encode(out.getvalue()).decode()


# ---- the reviewer: a coordinator with the grid, drawings and site visits; no setup, agencies, bills or other projects
reviewer = env["res.users"].sudo().with_context(no_reset_password=True).create({
    "name": "Play Review (demo)", "login": LOGIN, "password": password,
    "group_ids": [(4, ref("base.group_user").id), (4, ref("rvt_base.group_rvt_coordinator").id),
                  (4, ref("rvt_base.group_rvt_store_review").id)],
})
keep = {"grid", "drawings", "mom"}
groups = env["res.users"]._rvt_access_groups()
reviewer.sudo().with_context(rvt_access_by_hand=True).write({"group_ids": [
    (4, g.id) if key in keep else (3, g.id) for key, g in groups.items()]})
assert reviewer.rvt_access() == keep, reviewer.rvt_access()

# ---- invented agencies, nobody with a phone number
Partner = env["res.partner"].sudo()


def agency(name, codes, person):
    firm = Partner.create({"name": name, "rvt_is_agency": True, "is_company": True,
                           "rvt_trade_ids": [(6, 0, [trade[c].id for c in codes if c in trade])]})
    Partner.create({"name": person, "parent_id": firm.id})
    return firm


civil = agency("Sample Civil Works (demo)", ["civ", "tile"], "Sample Mason")
elec = agency("Sample Electricals (demo)", ["elec"], "Sample Electrician")
carp = agency("Sample Carpentry (demo)", ["carp"], "Sample Carpenter")
pop = agency("Sample POP Works (demo)", ["pop"], "Sample POP Worker")

# ---- the project, set up as the six steps of onboarding do it
preset = ref("rvt_base.preset_3bhk")
proposal = Project.rvt_onboard_proposal(preset.id)
result = Project.rvt_onboard({
    "name": PROJECT, "client_name": "Sample Client (demo)", "client_phone": False,
    "site_area": "Sample area", "site_address": "Invented address, for the app review only",
    "site_kind": "home", "site_label": "3 BHK (sample)", "billed_to": "client",
    "designer_ids": [], "coordinator_ids": [reviewer.id],
    "entities": [dict(e, key="n%s" % i) for i, e in enumerate(proposal["entities"])],
    "trades": [
        {"trade_id": trade["civ"].id, "agency_id": civil.id},
        {"trade_id": trade["elec"].id, "agency_id": elec.id},
        {"trade_id": trade["carp"].id, "agency_id": carp.id},
        {"trade_id": trade["pop"].id, "agency_id": pop.id},
        {"trade_id": trade["plmb"].id, "agency_id": False, "decide_by": str(day(4))},
    ],
})
project = Project.browse(result["project_id"])
# the reviewer is the whole team: no real person's name, login or approval reaches the review
project.write({"rvt_principal_id": reviewer.id, "rvt_designer_ids": [(6, 0, [])], "rvt_coordinator_ids": [(6, 0, [reviewer.id])]})

# ---- work under way
Task = env["project.task"].sudo()


def line(room, code):
    return Task.search([("project_id", "=", project.id), ("rvt_kind", "=", "work"),
                        ("parent_id.name", "=", room), ("rvt_trade_id", "=", trade[code].id)], limit=1)


rooms = project.rvt_entity_ids
names = rooms.mapped("name")
first = names[:4]
for room in first:
    civ_line = line(room, "civ")
    if civ_line:
        civ_line.rvt_set_state("done")
for room in first[:2]:
    e_line = line(room, "elec")
    if e_line:
        phase = trade["elec"].phase_ids[:2][-1:] if "phase_ids" in trade["elec"]._fields else False
        e_line.rvt_set_state("working", phase_id=phase.id if phase else None)
if len(first) > 2 and line(first[2], "elec"):
    line(first[2], "elec").rvt_set_state("waiting", cause="material", note="Switch plates on order (sample)")
if len(first) > 1 and line(first[1], "carp"):
    line(first[1], "carp").rvt_set_state("waiting", cause="client", note="Laminate shade to be chosen (sample)")

# everything below is done AS the reviewer (with full rights), so the screens show "Play", never the system user
as_reviewer = lambda model: env[model].with_user(reviewer).sudo()

# ---- drawings: two released to their agencies, one being drawn
Drawing = as_reviewer("rvt.drawing")
plan = [(n, 260, 190) for n in first] + [("Living room", 380, 190)]
specs = [
    ("EL-01", "Electrical layout", "elec", [elec], pdf("Electrical layout", "EL-01", plan)),
    ("FC-01", "Furniture and joinery", "carp", [carp], pdf("Furniture and joinery", "FC-01", plan)),
]
for code, title, t, receivers, file in specs:
    drawing = Drawing.create({"project_id": project.id, "code": code, "name": title, "trade_id": trade[t].id,
                              "designer_id": reviewer.id, "due_date": day(-2)})
    drawing.action_send_for_approval(file, "%s.pdf" % code, "Sample drawing")
    if drawing.state == "awaiting_approval":
        drawing.action_approve()
    drawing.action_release([a.id for a in receivers])
    if code == "EL-01":
        drawing.rvt_ask(elec.child_ids[:1], "Is the TV point at 1200 mm or 450 mm? (sample question)")
Drawing.create({"project_id": project.id, "code": "PL-01", "name": "Plumbing layout", "trade_id": trade["plmb"].id,
                "designer_id": reviewer.id, "due_date": day(5)})

# ---- a site visit with points for the agencies
Visit, Point = as_reviewer("rvt.visit"), as_reviewer("rvt.point")
visit = Visit.browse(Visit.rvt_start(project.id))
room = rooms[:1]
Point.rvt_add([
    {"project_id": project.id, "visit_id": visit.id, "for_kind": "agency", "partner_id": elec.id,
     "entity_id": room.id, "text": "Shift the switch board 150 mm to the left (sample)", "due_date": day(2),
     "photo": photo("Sample site photo")},
    {"project_id": project.id, "visit_id": visit.id, "for_kind": "agency", "partner_id": civil.id,
     "entity_id": room.id, "text": "Level the floor near the balcony door (sample)", "due_date": day(3)},
    {"project_id": project.id, "visit_id": visit.id, "for_kind": "agency", "partner_id": carp.id,
     "text": "Send the laminate shade card (sample)", "due_date": day(1)},
])

env["ir.config_parameter"].sudo().set_str("rvt.review_logins", LOGIN)
env.cr.commit()
print("review project %s (id %s), reviewer %s (id %s), rooms %s, drawings %s, points %s" % (
    project.name, project.id, reviewer.login, reviewer.id, len(rooms),
    Drawing.search_count([("project_id", "=", project.id)]), Point.search_count([("project_id", "=", project.id)])))
