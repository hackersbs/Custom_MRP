from odoo import models, fields, api, _

class MrpBom(models.Model):
    _inherit = 'mrp.bom'

    auto_procure = fields.Boolean(
        string='Automated Stock Procurement',
        default=False,
        help="If enabled, stock procurement for components will be triggered when a Manufacturing Order is created."
    )
    procurement_priority = fields.Selection([
        ('0', 'Normal'),
        ('1', 'Urgent'),
    ], string='Procurement Priority', default='0')

    @api.constrains('auto_procure')
    def _check_auto_procure(self):
        for record in self:
            if record.auto_procure and not record.bom_line_ids:
                pass # Logic for validation could be added here
