from odoo import api, fields, models


class RvtTrade(models.Model):
    _name = "rvt.trade"
    _description = "Trade"
    _order = "sequence, id"

    name = fields.Char(required=True, translate=True)
    short_name = fields.Char(
        string="Short name", required=True, translate=True,
        help="Shown as the column heading of the work grid.")
    code = fields.Char(required=True, help="Stable key used by the app and by imports.")
    covers = fields.Char(translate=True, help="What this trade usually does on a site.")
    is_usual = fields.Boolean(
        string="Usually on a project", help="Pre-ticked in the trades step of onboarding.")
    sequence = fields.Integer(default=10)
    active = fields.Boolean(default=True)
    phase_ids = fields.One2many(
        "rvt.trade.phase", "trade_id", string="Phases",
        help="The stages this trade's work goes through on a site, in order (Electrical: jari work, wiring, ...).")

    _code_uniq = models.Constraint("unique (code)", "A trade with this code already exists.")

    @api.model
    def _rvt_init_usual(self, codes):
        """Mark the usual trades once; later changes in Setup are kept."""
        if not self.with_context(active_test=False).search_count([("is_usual", "=", True)]):
            self.search([("code", "in", codes)]).write({"is_usual": True})


class RvtTradePhase(models.Model):
    """One stage of a trade's work. A work line names the phase it is at, so the office sees which
    stages are behind it and at which one it waits (owner's request, 30 Nov 2026)."""
    _name = "rvt.trade.phase"
    _description = "Phase of a trade's work"
    _order = "trade_id, sequence, id"

    name = fields.Char(required=True, translate=True)
    trade_id = fields.Many2one("rvt.trade", required=True, ondelete="cascade", index=True)
    sequence = fields.Integer(default=10)
    active = fields.Boolean(default=True)
