{
    'name': 'Custom Manufacturing ERP',
    'version': '17.0.1.0.0',
    'category': 'Manufacturing',
    'summary': 'Custom manufacturing automation with real-time inventory and quality triggers.',
    'description': """
        Custom Odoo v17 Manufacturing module:
        - Automated stock procurement logic in BoM.
        - Interactive Workshop Dashboard with OWL.
        - Automated quality check triggers during production.
        - Real-time inventory integration.
    """,
    'author': 'Antigravity',
    'depends': ['mrp', 'stock'],
    'data': [
        'security/ir.model.access.csv',
        'views/workshop_dashboard_views.xml',
    ],
    'assets': {
        'web.assets_backend': [
            'custom_mrp/static/src/css/workshop_dashboard.css',
            'custom_mrp/static/src/js/workshop_dashboard.js',
            'custom_mrp/static/src/xml/workshop_dashboard.xml',
        ],
    },
    'installable': True,
    'application': True,
    'license': 'LGPL-3',
}
