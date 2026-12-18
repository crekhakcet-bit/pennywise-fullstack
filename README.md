# Pennywise — Income & Expense Tracker (Milestone Project 1)

**Pennywise** is a clean, responsive personal finance tracker built with **HTML5, CSS3, and Vanilla JavaScript**. It allows users to log income and expenses, view real-time financial summaries, filter transactions, and persist all data in the browser using `localStorage`.

- **Live Website:** https://crekhakcet-bit.github.io/pennywise-fullstack/
- **GitHub Repository:** https://github.com/crekhakcet-bit/pennywise-fullstack

---

## Features

- **Add Transactions:** Record Description, Amount, Type (Income / Expense), Category, and Date.
- **Live Summary Cards:** Automatically calculates Total Income, Total Expenses, and Current Balance.
- **Transaction History:** Color-coded income (green) and expenses (red) with **Edit** and **Delete** buttons.
- **Filters:** Filter transactions by **All**, **Income**, or **Expenses**.
- **Form Validation:** Prevents empty fields and non-positive amounts with clear error messages.
- **Empty State:** Friendly message when no transactions exist.
- **Persistent Storage:** Saves and restores transactions automatically via `localStorage`.
- **Responsive Design:** Built with CSS Flexbox, Grid, and media queries for desktop and mobile.

---

## Project Structure

```text
pennywise-project/
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions workflow for GitHub Pages
├── screenshots/            # Application screenshots
├── index.html              # Semantic HTML5 structure
├── style.css               # Responsive CSS3 styling
├── script.js               # Vanilla JavaScript & localStorage logic
└── README.md               # Project documentation
```

---

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/crekhakcet-bit/pennywise-fullstack.git
   cd pennywise-fullstack
   ```
2. Open `index.html` directly in your browser (or use a local static server such as VS Code Live Server).

---

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which packages `index.html`, `style.css`, `script.js`, and `screenshots/` and deploys them to GitHub Pages at:
https://crekhakcet-bit.github.io/pennywise-fullstack/
