# Pennywise — Income & Expense Tracker

**Pennywise** is a full-stack personal finance management application built with React, Vite, Tailwind CSS, Recharts, Node.js, Express, and MongoDB. It helps users track income, manage expenses, analyze spending trends, and monitor savings with a modern fintech interface.

- **Live Frontend (GitHub Pages):** https://crekhakcet-bit.github.io/pennywise-income-expense-tracker/
- **GitHub Repository:** https://github.com/crekhakcet-bit/pennywise-income-expense-tracker

---

## Features

- **Landing Page:** Modern fintech SaaS landing page with animated financial preview, feature highlights, and light/dark theme support.
- **Authentication:** JWT-based registration, login, logout, password hashing with `bcryptjs`, and strict user-specific data isolation.
- **Dashboard:** Real-time KPIs (Total Income, Total Expenses, Available Balance, Total Savings), Monthly Income vs. Expense bar chart, Expense Category pie chart, Recent Transactions, and Monthly Financial Overview.
- **Transaction Management:** Add, edit, and delete income/expense transactions with search, type/category filtering, sorting, pagination, and one-click CSV export.
- **Analytics:** Interactive charts for monthly comparisons, category-wise expenses, daily spending trends, savings overview, and income distribution with date-range filters.
- **Category Management:** Pre-seeded default income & expense categories plus full CRUD for custom color-coded categories.
- **Profile & Settings:** Update personal info, change password, select preferred currency (`USD`, `EUR`, `GBP`, `INR`, `CAD`, `AUD`, `JPY`), and toggle light/dark mode.

---

## Technology Stack

**Frontend (`client/`):**
- React.js & Vite
- Tailwind CSS
- Recharts
- Lucide React
- React Router (`HashRouter` for GitHub Pages compatibility)

**Backend (`server/`):**
- Node.js & Express.js
- MongoDB Atlas & Mongoose
- JSON Web Tokens (`jsonwebtoken`) & `bcryptjs`

---

## Architecture & Folder Structure

```text
pennywise-project/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow for GitHub Pages
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/         # AppLayout, Logo, ProtectedRoute, TransactionModal
│   │   ├── context/            # AuthContext, ThemeContext
│   │   ├── pages/              # Landing, Login, Register, Dashboard, Transactions, Analytics, Categories, Settings
│   │   ├── services/           # REST API client (api.js)
│   │   └── utils/              # Currency/date formatters & CSV export
│   └── vite.config.js          # Configured with base: '/pennywise-income-expense-tracker/'
└── server/                     # Express + MongoDB REST API
    ├── config/                 # MongoDB connection
    ├── controllers/            # authController, transactionController, categoryController
    ├── middleware/             # JWT protect middleware & error handlers
    ├── models/                 # User, Transaction, Category Mongoose schemas
    ├── routes/                 # /api/auth, /api/transactions, /api/categories
    ├── tests/                  # Node.js built-in API & utility tests
    └── utils/                  # JWT generator & default categories
```

---

## Installation & Environment Setup

### 1. Clone the repository
```bash
git clone https://github.com/crekhakcet-bit/pennywise-income-expense-tracker.git
cd pennywise-income-expense-tracker
```

### 2. Backend Setup (`server/`)
```bash
cd server
npm install
cp .env.example .env
```
Configure `server/.env`:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```
Run the backend:
```bash
npm run dev
```

### 3. Frontend Setup (`client/`)
```bash
cd client
npm install
npm run dev
```
Optionally set `VITE_API_URL` in `client/.env` when pointing to a deployed backend (defaults to `http://localhost:5000/api`).

---

## API Endpoints

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | API health check | Public |
| `POST` | `/api/auth/register` | Register user & seed default categories | Public |
| `POST` | `/api/auth/login` | Authenticate user & return JWT | Public |
| `GET` | `/api/auth/profile` | Get current user profile | Private |
| `PUT` | `/api/auth/profile` | Update profile & preferences | Private |
| `PUT` | `/api/auth/password` | Change password | Private |
| `GET` | `/api/transactions` | List transactions (filter, search, sort, paginate) | Private |
| `POST` | `/api/transactions` | Create transaction | Private |
| `PUT` | `/api/transactions/:id` | Update transaction | Private |
| `DELETE` | `/api/transactions/:id` | Delete transaction | Private |
| `GET` | `/api/transactions/dashboard` | Dashboard KPIs & charts | Private |
| `GET` | `/api/transactions/analytics` | Date-filtered analytics | Private |
| `GET` | `/api/categories` | List user categories | Private |
| `POST` | `/api/categories` | Create custom category | Private |
| `PUT` | `/api/categories/:id` | Update category | Private |
| `DELETE` | `/api/categories/:id` | Delete category | Private |

---

## Deployment Notes

- **Frontend:** Automatically built and deployed to GitHub Pages via `.github/workflows/deploy.yml` on every push to `main`.
- **Backend:** GitHub Pages hosts static frontend assets only. Deploy `server/` separately to a Node.js host (e.g., Render, Railway, or Fly.io) with `PORT`, `MONGO_URI`, and `JWT_SECRET` configured, and set `VITE_API_URL` in the frontend build environment.

---

## Screenshots

- **Landing Page:** Hero section with animated financial preview, features overview, and theme toggle.
- **Dashboard:** KPI cards, monthly income vs. expense bar chart, category pie chart, and recent transactions.
- **Transactions & Analytics:** Full ledger with CSV export and multi-chart analytics.
