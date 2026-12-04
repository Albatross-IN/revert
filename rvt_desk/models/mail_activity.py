"""Home › Action required: what a card adds to the standard activity (4 Dec 2026).

The card is the activity itself; only two things of Google Keep's cards are not in it: a colour and a pin. The pin is
each person's own (the one who gave the card and the one it is for each keep their own board in order)."""
from odoo import fields, models


class MailActivity(models.Model):
    _inherit = "mail.activity"

    rvt_colour = fields.Char("Card colour", help="The colour of the card in Action required, on the desk and in the app.")
    rvt_pin_ids = fields.Many2many(
        "res.users", "rvt_activity_pin_rel", "activity_id", "user_id", string="Pinned by",
        help="People who keep this card at the top of their Action required.")
