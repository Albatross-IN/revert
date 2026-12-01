"""Remove the app stores' review project and login made by demo_site.py, when the stores no longer need them.

    odoo-bin shell -c <conf> -d <db> --no-http < tools/ops/play_review/remove_demo_site.py

The reviewers' logins are archived (its history stays readable), the invented project is archived with its work, and
the invented agencies are archived. Nothing else is touched: only records whose names demo_site.py gave.
"""
LOGINS = ["playreview", "storereview"]
PROJECT = "Sample Residence (demo)"
AGENCIES = ["Sample Civil Works (demo)", "Sample Electricals (demo)", "Sample Carpentry (demo)", "Sample POP Works (demo)"]

project = env["project.project"].sudo().with_context(active_test=False).search([("name", "=", PROJECT)])
user = env["res.users"].sudo().with_context(active_test=False).search([("login", "in", LOGINS)])
agencies = env["res.partner"].sudo().with_context(active_test=False).search([("name", "in", AGENCIES), ("rvt_is_agency", "=", True)])
for device in env["rvt.api.device"].sudo().search([("user_id", "in", user.ids)]):
    device._sign_out()
project.write({"active": False})
(agencies | agencies.child_ids).write({"active": False})
user.write({"active": False})
ICP = env["ir.config_parameter"].sudo()
left = [x.strip() for x in ICP.get_str("rvt.review_logins", "").split(",") if x.strip() and x.strip() not in LOGINS]
ICP.set_str("rvt.review_logins", ",".join(left) or False)
# the store reviewers' numbers and code go too (the invented contacts are archived with their firms)
ICP.set_str("rvt.review_phones", False)
ICP.set_str("rvt.review_code", False)
env.cr.commit()
print("archived: project %s, login %s, agencies %s" % (project.ids, user.ids, agencies.ids))
