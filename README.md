# SankeFlow Manufacturing ERP (Workshop Workstation)

A specialized Odoo v17 module designed to transform the standard manufacturing workflow into a high-visibility, automated workshop environment. It features a personalized workstation dashboard, real-time automation, and a built-in interactive game zone.

## 🚀 Key Features

### 1. Sanke's Workstation Dashboard
A modern, single-page interface providing mission-critical visibility:
- **Live Status Cards**: Instant counts for orders *Waiting for Parts*, *Ready to Start*, *On Workshop Floor*, and *Quality Check*.
- **Interactive MO Table**: A color-coded list of all active Manufacturing Orders with direct click-to-open access.
- **Direct Creation**: A "Create New Order" button integrated directly into the dashboard for rapid job initiation.
- **Glassmorphism UI**: High-end aesthetic with responsive layouts and modern CSS transitions.

### 2. Intelligent Business Logic (MRP)
Automation designed to reduce manual overhead:
- **Auto-Procurement Logic**: Added to the Bill of Materials (BoM). When enabled, the system automatically triggers stock procurement rules for components the moment a Manufacturing Order is confirmed.
- **Quality Control Triggers**: Backend logic that identifies production milestones and automatically flags orders for quality inspection (Dashboard 'Quality' status).
- **Consolidated Stock Flow**: Real-time integration between MRP and Inventory to track component reservations.

### 3. Fun Zone - Snake Game
An interactive "Easter Egg" built into the dashboard using the Odoo OWL Framework:
- **Embedded Game Loop**: A fully functional Snake game written in modern JavaScript within the Odoo client action.
- **High Scores**: Real-time score tracking as the snake consumes "materials" (red dots).
- **Controls**: Optimized for keyboard input (Arrow keys or WASD).

---

## 🛠️ Installation & Running

### Prerequisites
- Odoo 17.0+
- Python 3.10+
- PostgreSQL

### Setup
1. Clone this repository into your Odoo custom addons directory.
2. Ensure the `mrp` and `stock` base modules are installed.
3. Update your `odoo.conf` to include the path to this folder.

### Running the Module
To start Odoo and ensure all custom views and JavaScript assets are loaded, use the following command:

```powershell
.\venv\Scripts\python.exe odoo-server\odoo-bin -c odoo.conf -u custom_mrp
```

### Accessing the Dashboard
- Log in to your Odoo instance (default: `http://localhost:8069`).
- Open the **App Switcher** (Home Menu).
- Click on the **"Sanke's Workstation"** icon.

---

## 🏗️ Technical Stack
- **Backend**: Python (Odoo Framework)
- **Frontend**: OWL (Odoo Web Library), JavaScript, XML
- **Styling**: Vanilla CSS (Custom modern workstation theme)
- **Database**: PostgreSQL

---
*Created by Antigravity for Sanke's Manufacturing Enterprise.*
