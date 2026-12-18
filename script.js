// ============================================================================
// Pennywise — Vanilla JavaScript (Milestone Project 1)
// Uses localStorage to persist transactions in the browser.
// ============================================================================

const STORAGE_KEY = 'pennywise_transactions_v1';

// Application state
let transactions = [];
let currentFilter = 'all';
let editingId = null;

// DOM Elements
const form = document.getElementById('transaction-form');
const formTitle = document.getElementById('form-title');
const formError = document.getElementById('form-error');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');
const submitBtn = document.getElementById('submit-btn');
const cancelEditBtn = document.getElementById('cancel-edit-btn');

const totalIncomeEl = document.getElementById('total-income');
const totalExpensesEl = document.getElementById('total-expenses');
const currentBalanceEl = document.getElementById('current-balance');

const transactionListEl = document.getElementById('transaction-list');
const emptyStateEl = document.getElementById('empty-state');
const filterButtons = document.querySelectorAll('.filter-btn');

// Set default date to today
const setDefaultDate = () => {
  dateInput.value = new Date().toISOString().split('T')[0];
};

// Format a number as USD currency
const formatCurrency = (value) => {
  const num = Number(value) || 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(num);
};

// Load transactions from localStorage
const loadTransactions = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    transactions = saved ? JSON.parse(saved) : [];
  } catch (error) {
    transactions = [];
  }
};

// Save transactions to localStorage
const saveTransactions = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
};

// Show or hide form validation error
const showError = (message) => {
  formError.textContent = message;
  formError.hidden = false;
};

const clearError = () => {
  formError.textContent = '';
  formError.hidden = true;
};

// Update the three summary cards
const updateSummary = () => {
  const totalIncome = transactions
    .filter((tx) => tx.type === 'income')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalExpenses = transactions
    .filter((tx) => tx.type === 'expense')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const balance = totalIncome - totalExpenses;

  totalIncomeEl.textContent = formatCurrency(totalIncome);
  totalExpensesEl.textContent = formatCurrency(totalExpenses);
  currentBalanceEl.textContent = formatCurrency(balance);
};

// Render the filtered transaction list
const renderTransactions = () => {
  const filtered = transactions.filter((tx) => {
    if (currentFilter === 'all') return true;
    return tx.type === currentFilter;
  });

  transactionListEl.innerHTML = '';

  if (filtered.length === 0) {
    emptyStateEl.hidden = false;
    return;
  }

  emptyStateEl.hidden = true;

  filtered.forEach((tx) => {
    const li = document.createElement('li');
    li.className = 'transaction-item';

    const sign = tx.type === 'income' ? '+' : '-';
    const amountClass = tx.type === 'income' ? 'income-text' : 'expense-text';

    li.innerHTML = `
      <div class="tx-info">
        <p class="tx-desc">${tx.description}</p>
        <p class="tx-meta">${tx.category} &bull; ${tx.date}</p>
      </div>
      <div class="tx-right">
        <span class="tx-amount ${amountClass}">${sign}${formatCurrency(tx.amount)}</span>
        <div class="tx-actions">
          <button type="button" class="action-btn edit" data-id="${tx.id}">Edit</button>
          <button type="button" class="action-btn delete" data-id="${tx.id}">Delete</button>
        </div>
      </div>
    `;

    transactionListEl.appendChild(li);
  });
};

// Re-render both summary and list
const renderApp = () => {
  updateSummary();
  renderTransactions();
};

// Reset form to "Add" mode
const resetForm = () => {
  form.reset();
  setDefaultDate();
  editingId = null;
  formTitle.textContent = 'Add Transaction';
  submitBtn.textContent = 'Add Transaction';
  cancelEditBtn.hidden = true;
  clearError();
};

// Handle form submission (Add or Edit)
form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearError();

  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeInput.value;
  const category = categoryInput.value;
  const date = dateInput.value;

  // Validation
  if (!description || !category || !date || !amountInput.value) {
    showError('Please fill in all fields before submitting.');
    return;
  }

  if (Number.isNaN(amount) || amount <= 0) {
    showError('Amount must be a positive number greater than 0.');
    return;
  }

  if (editingId) {
    // Update existing transaction
    transactions = transactions.map((tx) =>
      tx.id === editingId
        ? { ...tx, description, amount, type, category, date }
        : tx
    );
  } else {
    // Add new transaction at the top
    const newTransaction = {
      id: Date.now().toString(),
      description,
      amount,
      type,
      category,
      date,
    };
    transactions.unshift(newTransaction);
  }

  saveTransactions();
  renderApp();
  resetForm();
});

// Handle Edit and Delete button clicks using event delegation
transactionListEl.addEventListener('click', (event) => {
  const target = event.target;
  const id = target.getAttribute('data-id');
  if (!id) return;

  if (target.classList.contains('delete')) {
    transactions = transactions.filter((tx) => tx.id !== id);
    if (editingId === id) {
      resetForm();
    }
    saveTransactions();
    renderApp();
  }

  if (target.classList.contains('edit')) {
    const tx = transactions.find((item) => item.id === id);
    if (!tx) return;

    editingId = tx.id;
    descriptionInput.value = tx.description;
    amountInput.value = tx.amount;
    typeInput.value = tx.type;
    categoryInput.value = tx.category;
    dateInput.value = tx.date;

    formTitle.textContent = 'Edit Transaction';
    submitBtn.textContent = 'Save Changes';
    cancelEditBtn.hidden = false;
    clearError();
  }
});

// Cancel edit mode
cancelEditBtn.addEventListener('click', resetForm);

// Handle filter button clicks
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.getAttribute('data-filter');
    renderTransactions();
  });
});

// Initialize application on page load
loadTransactions();
setDefaultDate();
renderApp();
