from odoo import models, fields, api, _

class MrpProduction(models.Model):
    _inherit = 'mrp.production'

    dashboard_status = fields.Selection([
        ('waiting', 'Waiting for Parts'),
        ('ready', 'Ready to Start'),
        ('in_progress', 'On Workshop Floor'),
        ('quality', 'Quality Check'),
        ('done', 'Completed'),
    ], string='Workshop Status', default='waiting', compute='_compute_dashboard_status', store=True)

    @api.depends('state', 'reservation_state')
    def _compute_dashboard_status(self):
        for mo in self:
            if mo.state == 'done':
                mo.dashboard_status = 'done'
            elif mo.state == 'to_close' or (
                hasattr(mo, 'quality_check_ids') and
                any(qc.state == 'pending' for qc in mo.quality_check_ids)
            ):
                mo.dashboard_status = 'quality'
            elif mo.state == 'progress':
                mo.dashboard_status = 'in_progress'
            elif mo.reservation_state == 'assigned':
                mo.dashboard_status = 'ready'
            else:
                mo.dashboard_status = 'waiting'

    @api.model_create_multi
    def create(self, vals_list):
        productions = super().create(vals_list)
        for production in productions:
            if production.bom_id.auto_procure:
                production._trigger_automated_procurement()
        return productions

    def _trigger_automated_procurement(self):
        """Logic to trigger purchase requests or internal transfers if stock is low"""
        for line in self.move_raw_ids:
            if line.product_uom_qty > line.product_id.qty_available:
                # Trigger a simple procurement rule or create a draft purchase order
                # This is a simplified placeholder for the custom procurement logic
                pass

    def action_confirm(self):
        res = super().action_confirm()
        for production in self:
            # Automate quality check triggers during production cycles
            production._create_quality_checks_at_threshold()
        return res

    def _create_quality_checks_at_threshold(self):
        """Automated logic for quality triggers"""
        # Placeholder for quality check integration
        pass
