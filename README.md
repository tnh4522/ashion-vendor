<div align="center">

# Ashion Vendor

**Fashion E-Commerce Admin & Multi-Store Vendor Management Portal**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Ant Design](https://img.shields.io/badge/Ant%20Design-5.20-0170FE?style=flat-square&logo=antdesign&logoColor=white)](https://ant.design/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.4-FF6384?style=flat-square&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=flat-square)](#license)

[Overview](#overview) •
[Key Features](#key-features) •
[Architecture](#architecture) •
[Getting Started](#getting-started) •
[Demo Mode](#demo-mode--backend-integration) •
[Deployment](#deployment)

</div>

---

## Overview

**Ashion Vendor** is a full-featured single-page administration platform built for fashion retailers, multi-branch showrooms, and e-commerce vendors. Designed with **React 18**, **Vite**, **Ant Design**, and **Bootstrap 5** on top of the Sneat admin layout, it unifies catalog operations, multi-warehouse inventory tracking, order fulfillment, CRM analytics, storefront administration, payment/delivery configuration, and granular role-based access control (RBAC) in one workspace.

Out of the box, the application runs in **self-contained Demo Mode** via an Axios mock adapter backed by browser `localStorage`, enabling instant exploration of every CRUD workflow, filter, chart, export, and audit stream with zero backend setup.

---

## Key Features

### Analytics & Reporting
- **Executive Dashboard:** Total Revenue, Company Growth, Profit/Sales/Payments/Transactions KPI cards, Order Statistics doughnut breakdown, Income/Expenses/Profit tabbed analytics, and recent transaction feeds powered by **Chart.js**.
- **Customer Insights:** Individual customer purchase history, monthly sales bar charts, and product market-share visualizations.

### Catalog & Merchandising
- **Product Lifecycle:** 4-step product creation wizard and tabbed product editor covering basic metadata, auto-generated URL slugs, SKU/barcode tracking, pricing/sale-price validation, SEO metadata, and up to 5 gallery images.
- **Variant & Multi-Warehouse Inventory:** Manage size/color combinations grouped across multiple warehouse locations with inline stock adjustments.
- **Discovery & AI Workflows:** Advanced slide-out filter drawer (exact/fuzzy search, multi-category, status, `$0–$1,000` price slider), automated discount recommendations, visual **Image Search**, and **AI Image Generation** product cloning.
- **Hierarchical Categories & Data Exchange:** Parent/subcategory tree with batch activation, deactivation, deletion, bulk import (**CSV**, **JSON**, **Excel**), and selective export (**CSV**, **Excel**, **JSON**, **PDF** with embedded imagery).

### Orders, Fulfillment & Store Operations
- **End-to-End Order Management:** Create orders with interactive customer/product lookup modals, variant selection, automatic tax and shipping calculation, and EmailJS order confirmation hooks.
- **Fulfillment & Invoicing:** Track order states (`PENDING`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELED`, `RETURNED`) and payment states (`UNPAID`, `PAID`, `REFUNDED`), and generate print-ready invoices via `react-to-print`.
- **Warehouses, Showrooms & Brands:** Manage regional stock centers with stock-level alerts, multi-store profiles, **My Store** operational settings (policies, notifications, locale/currency preferences), and brand directories.
- **Shipping & Payment Gateways:** Configure Standard and Express carrier credentials, default payment methods (COD, Card, QR Code, Bank Transfer, PayPal), and **Viva Payments** test/production environments.

### Security, RBAC & Auditing
- **Role-Based Access Control:** Dynamic sidebar filtering and route-level protection (`ProtectedRoute`) supporting `any` or `all` permission scope checks across custom and default roles (`ADMIN`, `MANAGER`, `STAFF`, `WAREHOUSE`).
- **Staff & Schedule Management:** Manage staff accounts, per-user permission overrides, addresses, and weekly work schedules.
- **Real-Time Activity Logs:** Searchable, filterable audit trail capturing system actions with simulated real-time log updates and JSON payload inspection.

---

## Architecture

```mermaid
flowchart LR
    UI["React 18 UI Modules (Ant Design, Bootstrap 5, Chart.js)"]
    Router["React Router v6 (HashRouter + ProtectedRoute)"]
    Context["Contexts (UserContext & NotificationContext)"]
    API["Axios Client (src/service/service.jsx)"]
    Mock["mockAxiosAdapter (Demo Mode - Default)"]
    LS[("Browser localStorage: ashion_mock_db_en_v3")]
    Backend["Live REST API (Optional Production Backend)"]
    Ext["External Services (Viva Payments Proxy & EmailJS)"]

    Router --> UI
    Context --> Router
    Context --> UI
    UI --> API
    UI -.-> Ext
    API --> Mock
    Mock <--> LS
    API -. "Disable mock adapter" .-> Backend
```

### Core Routes & Permission Scopes

| Module | Route(s) | Required Scope(s) |
| --- | --- | --- |
| **Dashboard** | `/` | `dashboard:read` |
| **My Store** | `/my-store` | `store:read` |
| **Activity Logs** | `/activity`, `/activity/:id` | `activity:read` |
| **Products** | `/products`, `/add-product`, `/edit-product/:id`, `/products/image-search` | `product:read`, `product:create`, `product:update`, `product_image:read` |
| **Categories** | `/categories`, `/edit-category/:id`, `/categories/:id/products/:name` | `category:read`, `category:update` |
| **Orders** | `/orders`, `/add-order`, `/order-detail/:id` | `order:read`, `order:create` |
| **Inventory / Stocks** | `/stocks`, `/add-stock`, `/edit-stock/:id`, `/stock/detail/:id` | `stock:read`, `stock:create`, `stock:update` |
| **Customers** | `/customers`, `/add-customer`, `/edit-customer/:id`, `/customer/:id` | `customer:read`, `customer:create`, `customer:update` |
| **Stores & Brands** | `/stores`, `/add-store`, `/store-detail/:id`, `/brands`, `/add-brand`, `/brand-detail/:id` | `store:*`, `brand:*` |
| **Delivery & Payment** | `/delivery`, `/payment`, `/edit-payment-method` | `delivery:read`, `payment:read`, `payment:update` |
| **Users & Addresses** | `/users`, `/add-user`, `/user-detail/:id`, `/address`, `/create-address` | `user:read`, `user:create`, `address:read`, `address:create` |
| **Authorization (RBAC)** | `/roles`, `/role-default`, `/create-role`, `/edit-role/:id`, `/permissions` | `role:*`, `role_permission:assign`, `permissions:read` |
| **Account** | `/account` | Authenticated session |

---

## Tech Stack

| Layer | Libraries & Versions |
| --- | --- |
| **Framework & Build** | React `18.3.1`, Vite `5.4.1`, React Router DOM `6.26.2` |
| **UI & Design System** | Ant Design `5.20.6`, Ant Design Pro Components `2.7.19`, Bootstrap `5.3.3`, Sneat Admin Theme, Boxicons, Font Awesome |
| **Data Visualization** | Chart.js `4.4.7`, `react-chartjs-2` `5.2.0` |
| **Networking & State** | Axios `1.7.7`, React Context API, custom `mockAxiosAdapter` |
| **Import / Export / Print** | SheetJS (`xlsx` `0.18.5`), PapaParse `5.4.1`, jsPDF `2.5.2`, `jspdf-autotable` `3.8.4`, `react-to-print` `3.0.2` |
| **Utilities & Messaging** | Moment.js `2.30.1`, `qs` `6.13.0`, `slugify` `1.6.6`, `remove-accents` `0.5.0`, EmailJS `4.4.1` |
| **Linting** | ESLint `9.9.0`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` |

---

## Project Structure

```text
ashion-vendor/
├── public/
│   ├── admin/                      # Sneat admin template stylesheets, icons, and scripts
│   └── vite.svg
├── src/
│   ├── assets/                     # Static images and SVG assets
│   ├── component/                  # Shared UI components (LogoAdmin, SearchBar, address selectors, Helper)
│   ├── constant/                   # Currency formatter, permission helpers, region/delivery/payment configs
│   ├── context/                    # Global contexts (UserContext, NotificationContext)
│   ├── hooks/                      # Custom context hooks (useUserContext, useNotificationContext)
│   ├── layout/                     # Application shell (SideBar, Footer)
│   ├── page/
│   │   ├── Account/                # Profile, avatar upload, and preferences
│   │   ├── Activity/               # Live audit log stream and event detail view
│   │   ├── Address/                # Address management pages
│   │   ├── Authentication/         # Login, Register, Email Verification, Password Setup, ProtectedRoute
│   │   ├── Authorization/          # Role, default role, and permission management
│   │   ├── Brand/                  # Brand directory and detail forms
│   │   ├── Category/               # Category tree, detail view, CSV/Excel/JSON/PDF import-export
│   │   ├── Customer/               # Customer CRUD, order history, and analytics charts
│   │   ├── Dashboard/              # KPI cards and Chart.js analytics widgets
│   │   ├── Delivery/               # Standard & Express carrier configuration
│   │   ├── Order/                  # Order listing, creation, detail view, and printable invoice
│   │   ├── Payment/                # Payment methods and Viva Payments gateway configuration
│   │   ├── Product/                # Product CRUD, variant stock, AI image generation, image search
│   │   ├── Stock/                  # Multi-warehouse management and inventory breakdown
│   │   ├── Store/                  # Retail store management and My Store configuration
│   │   ├── User/                   # Staff accounts, schedules, addresses, and permissions
│   │   └── Unauthorized.jsx        # 403 Access Denied screen
│   ├── service/
│   │   ├── config.jsx              # Environment base URLs and default request headers
│   │   ├── mockAdapter.js          # Persistent localStorage-backed Axios mock adapter
│   │   ├── mockData.js             # Pre-seeded English fashion dataset (USD pricing)
│   │   └── service.jsx             # Configured Axios instance
│   ├── utils/                      # Shared domain constants, slug utilities, audit event helper
│   ├── App.jsx                     # Root route definitions and authenticated layout shell
│   └── main.jsx                    # React application entry point (HashRouter)
├── index.html                      # Document entry point
├── eslint.config.js                # ESLint flat config
├── vite.config.js                  # Vite dev server and API proxy configuration
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 18.x` (LTS recommended)
- **npm** `>= 9.x` (or **yarn**)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/tnh4522/ashion-vendor.git

# 2. Navigate to the project directory
cd ashion-vendor

# 3. Install dependencies
npm install
```

### Running Locally

```bash
npm run dev
```

> **Port Note:** `vite.config.js` defaults to `host: true` and `port: 80` (`strictPort: true`). If port `80` is occupied or requires administrator privileges on your system, launch Vite on an alternate port:
>
> ```bash
> npx vite --port 5173
> ```

### Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot module replacement (HMR). |
| `npm run build` | Compiles and bundles the production build into `dist/`. |
| `npm run preview` | Serves the compiled `dist/` bundle locally for verification. |
| `npm run lint` | Runs ESLint across all source files to check code quality. |

---

## Demo Mode & Backend Integration

### Built-In Demo Mode (Enabled by Default)

Ashion Vendor starts directly in the authenticated Dashboard with a complete pre-seeded English dataset:

| Entity | Pre-Seeded Demo Data |
| --- | --- |
| **Default Session** | `admin_demo` (`ADMIN`, wildcard `["*"]` scopes — login bypassed automatically) |
| **Catalog** | 12 fashion products (USD pricing), 16 categories (4 root + 12 subcategories), 6 brands |
| **Operations** | 4 regional warehouses, 3 flagship showrooms, 6 customers, 6 multi-status orders |
| **Access & Audit** | 4 staff users, 4 RBAC roles, 25 permission scopes, 8 initial audit logs + live simulated stream |

All create, update, and delete actions persist locally in `localStorage` under the key `ashion_mock_db_en_v3`. To reset the demo database to its clean initial state, remove `ashion_mock_db_en_v3` and `data` from `localStorage` in your browser DevTools and reload.

### Connecting to a Live Backend API

To disable Demo Mode and connect to a real REST backend:

1. **Configure Axios (`src/service/service.jsx`):** Point `API_URL` to your backend server and remove `adapter: mockAxiosAdapter` from `axios.create(...)`.
2. **Update Service URLs (`src/service/config.jsx`):** Set `BE_URL` and `FE_URL` to match your backend and frontend origins.
3. **Configure Dev Proxies (`vite.config.js`):** Update proxy targets (`/ngrok`, `/api-viva-accounts`, `/api-viva-checkout`) as required by your backend and payment gateway.
4. **Re-enable Authentication Enforcement:** Restore the `/login` route element in `src/App.jsx`, remove the auto-seeded `DEFAULT_DEMO_USER` fallback in `src/context/UserContext.jsx`, and enforce unauthenticated redirects in `src/page/Authentication/ProtectedRoute.jsx`.

---

## Deployment

Build the static production bundle:

```bash
npm run build
```

Deploy the resulting `dist/` directory to any static hosting platform (**Render**, **Vercel**, **Netlify**, **Cloudflare Pages**, or **Nginx**). Because routing uses `HashRouter` (`src/main.jsx`), deep links and page refreshes work out of the box without custom server rewrite rules.

---

## Contributing

Contributions, bug reports, and feature suggestions are welcome.

1. Fork the repository.
2. Create a descriptive branch (`git checkout -b feat/your-feature` or `fix/your-bugfix`).
3. Follow conventional commit messages (e.g., `feat:`, `fix:`, `docs:`, `chore:`).
4. Ensure `npm run build` completes cleanly before opening a Pull Request.

---

## License

This project is licensed under the **MIT License**.
