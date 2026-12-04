"""Home › Action required: what a card adds to the standard activity (4 Dec 2026).

The card is the activity itself; only two things of Google Keep's cards are not in it: a colour and a pin. The pin is
each person's own (the one who gave the card and the one it is for each keep their own board in order)."""
from odoo import api, fields, models


class MailActivity(models.Model):
    _inherit = "mail.activity"

    rvt_card = fields.Boolean(
        "Action required card", index=True, copy=False, readonly=True,
        help="Made in Home › Action required, on the desk or in the app. Only these show there: the MOM of the earlier "
             "way and the back office's other activities stay where they are.")
    rvt_colour = fields.Char("Card colour", help="The colour of the card in Action required, on the desk and in the app.")
    rvt_pin_ids = fields.Many2many(
        "res.users", "rvt_activity_pin_rel", "activity_id", "user_id", string="Pinned by",
        help="People who keep this card at the top of their Action required.")
    rvt_done_at = fields.Datetime(
        "Done at", compute="_compute_rvt_done_at", store=True, copy=False,
        help="When a card of Action required was marked done (the date alone is in Done Date): the cards show the time.")

    @api.depends("active")
    def _compute_rvt_done_at(self):
        for act in self:
            if act.active or not act.rvt_card:
                act.rvt_done_at = False
            elif not act.rvt_done_at:
                act.rvt_done_at = fields.Datetime.now()
