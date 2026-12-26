# Ashion Vendor

**Ashion Vendor** is a comprehensive fashion e-commerce admin and vendor management portal built with **React 18**, **Vite**, **Ant Design**, **Bootstrap 5**, and **Chart.js**. It provides end-to-end management for products, categories, multi-warehouse inventory, orders, customers, storefronts, payment gateways, shipping carriers, role-based access control (RBAC), and real-time audit logs.

The application ships with a built-in **Demo Mode** powered by a persistent client-side mock API adapter (`localStorage`), allowing you to explore every module immediately without setting up a backend server.

---

## Table of Contents

- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running Locally](#running-locally)
- [Available Scripts](#available-scripts)
- [Demo Mode & Backend Configuration](#demo-mode--backend-configuration)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## Key Features

- **Analytics Dashboard**
  - Interactive revenue, company growth, order category distribution, income/expenses/profit tabs, and recent transaction summaries powered by Chart.js.
- **Product & Catalog Management**
  - Multi-step product creation and tabbed product editing with auto-generated URL slugs, SKU tracking, pricing/sale validation, and image galleries.
  - Size and color variant management across multiple warehouse locations.
  - Advanced filtering drawer (exact/fuzzy search, multi-category filter, status filter, USD price slider).
  - Promotional discount recommendations, AI product image generation workflow, and visual image search.
- **Category Hierarchy & Bulk Import/Export**
  - Nested parent and subcategory management with batch activation, deactivation, and deletion.
  - Bulk import from **CSV**, **JSON**, and **Excel (`.xlsx`/`.xls`)** files.
  - Selective export to **CSV**, **Excel**, **JSON**, and **PDF** (with embedded images).
- **Order Management & Fulfillment**
  - Full order lifecycle (`PENDING`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELED`, `RETURNED`) and payment tracking (`UNPAID`, `PAID`, `REFUNDED`).
  - Interactive order creation with customer/product lookup modals, variant selection, automatic tax/shipping calculation, and EmailJS confirmation hooks.
  - Printable order invoices via `react-to-print`.
- **Inventory & Warehouse Management**
  - Multi-warehouse stock locations with per-warehouse product tables, variant quantities, and low-stock indicators.
- **Customer Management**
  - Customer profiles, cascading Region/District/Ward address selection, individual order history, and customer sales/market-share charts.
- **Storefront & Brand Administration**
  - Manage retail showrooms, store policies (warranty, returns, shipping), brand directories, and personalized **My Store** settings.
- **Delivery & Payment Configuration**
  - Configure Standard and Express delivery carrier credentials.
  - Manage default payment methods (COD, Card Payment, QR Code, Bank Transfer, PayPal) and Viva Payments test/production gateway settings.
- **Users, RBAC & Activity Logs**
  - Staff user management, weekly work schedules, custom role creation, and granular model/action permission toggles.
  - Real-time audit log viewer with filtering, search, and detailed event inspection.

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Core Framework** | React 18, Vite 5, React Router DOM v6 (`HashRouter`) |
| **UI & Styling** | Ant Design 5, Ant Design Pro Components, Bootstrap 5, Sneat Admin Theme, Boxicons, Font Awesome |
| **Charts & Visualization** | Chart.js 4, `react-chartjs-2` |
| **HTTP & Mock API** | Axios, custom `mockAxiosAdapter` with `localStorage` persistence |
| **Data & Documents** | SheetJS (`xlsx`), PapaParse, jsPDF, `jspdf-autotable`, `react-to-print` |
| **Utilities & Integrations** | Moment.js, `qs`, `slugify`, `remove-accents`, EmailJS (`@emailjs/browser`) |
| **Code Quality** | ESLint 9 (`eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) |

---

## Project Structure

```text
ashion-vendor/
├── public/
│   ├── admin/                 # Sneat admin template static assets (CSS, JS, fonts, images)
│   └── vite.svg
├── src/
│   ├── assets/                # Application static assets
│   ├── component/             # Shared UI components (LogoAdmin, SearchBar, address selectors, Helper)
│   ├── constant/              # Static configs, currency formatter, permissions, payment & delivery JSON
│   ├── context/               # React contexts (UserContext, NotificationContext)
│   ├── hooks/                 # Custom hooks (useUserContext, useNotificationContext)
│   ├── layout/                # Layout components (SideBar, Footer)
│   ├── page/
│   │   ├── Account/           # User profile and account settings
│   │   ├── Activity/          # Real-time activity logs and detail view
│   │   ├── Address/           # Address directory and creation form
│   │   ├── Authentication/    # Login, Register, VerifyEmail, CreatePassword, ProtectedRoute
│   │   ├── Authorization/     # Role and permission management (RBAC)
│   │   ├── Brand/             # Brand listing, creation, and detail pages
│   │   ├── Category/          # Category hierarchy, detail, import/export modals
│   │   ├── Customer/          # Customer CRUD, detail view, order history, charts
│   │   ├── Dashboard/         # Main analytics dashboard and chart widgets
│   │   ├── Delivery/          # Standard and Express shipping carrier management
│   │   ├── Order/             # Order management, creation, detail, printable invoice
│   │   ├── Payment/           # Payment methods and Viva Payments configuration
│   │   ├── Product/           # Product CRUD, variant inventory, image search & generation
│   │   ├── Stock/             # Warehouse management and stock detail views
│   │   ├── Store/             # Multi-store management and My Store configuration
│   │   ├── User/              # Staff accounts, schedules, addresses, and permissions
│   │   └── Unauthorized.jsx   # 403 Access Denied page
│   ├── service/
│   │   ├── config.jsx         # Backend/frontend base URLs and default headers
│   │   ├── mockAdapter.js     # Client-side Axios mock adapter with localStorage persistence
│   │   ├── mockData.js        # Pre-seeded English fashion dataset for Demo Mode
│   │   └── service.jsx        # Configured Axios API client instance
│   ├── utils/                 # Shared constants, slug helpers, and audit event dispatcher
│   ├── App.jsx                # Root router and layout shell
│   └── main.jsx               # Application entrypoint
├── index.html                 # HTML entry document
├── eslint.config.js           # ESLint flat configuration
├── vite.config.js             # Vite server and proxy configuration
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 18.x`
- **npm** `>= 9.x` (or **yarn**)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/tnh4522/ashion-vendor.git
   ```

2. Navigate into the project directory:

   ```bash
   cd ashion-vendor
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

### Running Locally

Start the Vite development server:

```bash
npm run dev
```

> **Note on Port Configuration:** `vite.config.js` is configured with `host: true` and `port: 80` (`strictPort: true`). If port `80` is already in use or requires elevated permissions on your machine, you can start Vite on an alternate port:
>
> ```bash
> npx vite --port 5173
> ```

Then open the local URL printed in your terminal (e.g., `http://localhost/` or `http://localhost:5173/`).

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot module replacement (HMR). |
| `npm run build` | Bundles the application for production into the `dist/` directory. |
| `npm run preview` | Locally previews the production build from `dist/`. |
| `npm run lint` | Runs ESLint across the codebase to check for code quality and style issues. |

---

## Demo Mode & Backend Configuration

### Built-in Demo Mode (Default)

Out of the box, Ashion Vendor runs in **Demo Mode**:

- **Auto-Authenticated Demo Admin:** `UserContext` initializes a default administrator session (`admin_demo` with wildcard `["*"]` permissions), bypassing the login wall so all features can be tested immediately.
- **Persistent Mock Database:** `src/service/service.jsx` routes Axios requests through `mockAxiosAdapter` (`src/service/mockAdapter.js`), seeded from `src/service/mockData.js` and persisted in browser `localStorage` under the key `ashion_mock_db_en_v3`.
- **Resetting Demo Data:** To restore the initial seed data, clear `ashion_mock_db_en_v3` (and `data`) in your browser's `localStorage` and reload the page.

### Connecting to a Live Backend API

To connect Ashion Vendor to a live REST API backend:

1. Open `src/service/service.jsx`, set `API_URL` to your backend endpoint, and remove the `adapter: mockAxiosAdapter` property from `axios.create(...)`.
2. Update `BE_URL` and `FE_URL` in `src/service/config.jsx` as needed.
3. Configure any required proxy targets (such as `/api-viva-accounts` or `/api-viva-checkout`) in `vite.config.js`.
4. Restore login route enforcement in `src/App.jsx`, `src/context/UserContext.jsx`, and `src/page/Authentication/ProtectedRoute.jsx`.

---

## Deployment

1. Build the production bundle:

   ```bash
   npm run build
   ```

2. Deploy the generated `dist/` directory to any static hosting provider (such as **Render**, **Vercel**, **Netlify**, or **Nginx**).

Because the application uses `HashRouter` (`src/main.jsx`), client-side routes work cleanly on static hosts without requiring custom server rewrite rules.

---

## Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch (`git checkout -b feat/your-feature`).
3. Commit your changes (`git commit -m "feat: add your feature"`).
4. Push to the branch (`git push origin feat/your-feature`).
5. Open a Pull Request describing your changes.

---

## License

This project is licensed under the **MIT License**.
