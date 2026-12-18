const Transaction = require('../models/Transaction');

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const buildDateFilter = (startDate, endDate) => {
  if (!startDate && !endDate) return null;
  const range = {};
  if (startDate) range.$gte = new Date(startDate);
  if (endDate) {
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    range.$lte = end;
  }
  return range;
};

/**
 * @desc    Get user transactions with filtering, sorting, search, pagination
 * @route   GET /api/transactions
 * @access  Private
 */
const getTransactions = async (req, res, next) => {
  try {
    const {
      type,
      category,
      search,
      startDate,
      endDate,
      sortBy = 'date',
      sortOrder = 'desc',
      page = 1,
      limit = 10,
    } = req.query;

    const filter = { user: req.user._id };

    if (type && ['income', 'expense'].includes(type)) {
      filter.type = type;
    }
    if (category && category !== 'all') {
      filter.category = category;
    }
    const dateRange = buildDateFilter(startDate, endDate);
    if (dateRange) {
      filter.date = dateRange;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ description: regex }, { category: regex }];
    }

    const allowedSort = ['date', 'amount', 'category', 'type', 'createdAt'];
    const sortField = allowedSort.includes(sortBy) ? sortBy : 'date';
    const sortDir = sortOrder === 'asc' ? 1 : -1;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const [transactions, total] = await Promise.all([
      Transaction.find(filter)
        .sort({ [sortField]: sortDir, _id: -1 })
        .skip(skip)
        .limit(limitNum),
      Transaction.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: transactions,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum) || 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new transaction
 * @route   POST /api/transactions
 * @access  Private
 */
const createTransaction = async (req, res, next) => {
  try {
    const { type, amount, category, description, date } = req.body;

    if (!type || amount === undefined || !category) {
      res.status(400);
      return next(new Error('Type, amount, and category are required'));
    }

    if (!['income', 'expense'].includes(type)) {
      res.status(400);
      return next(new Error('Type must be income or expense'));
    }

    const numericAmount = Number(amount);
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      res.status(400);
      return next(new Error('Amount must be a positive number'));
    }

    const transaction = await Transaction.create({
      user: req.user._id,
      type,
      amount: numericAmount,
      category: category.trim(),
      description: description ? description.trim() : '',
      date: date ? new Date(date) : new Date(),
    });

    res.status(201).json({
      success: true,
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a transaction
 * @route   PUT /api/transactions/:id
 * @access  Private
 */
const updateTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
    if (!transaction) {
      res.status(404);
      return next(new Error('Transaction not found'));
    }

    const { type, amount, category, description, date } = req.body;

    if (type !== undefined) {
      if (!['income', 'expense'].includes(type)) {
        res.status(400);
        return next(new Error('Type must be income or expense'));
      }
      transaction.type = type;
    }
    if (amount !== undefined) {
      const numericAmount = Number(amount);
      if (Number.isNaN(numericAmount) || numericAmount <= 0) {
        res.status(400);
        return next(new Error('Amount must be a positive number'));
      }
      transaction.amount = numericAmount;
    }
    if (category !== undefined) transaction.category = category.trim();
    if (description !== undefined) transaction.description = description.trim();
    if (date !== undefined) transaction.date = new Date(date);

    const updated = await transaction.save();
    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a transaction
 * @route   DELETE /api/transactions/:id
 * @access  Private
 */
const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
    if (!transaction) {
      res.status(404);
      return next(new Error('Transaction not found'));
    }

    await transaction.deleteOne();
    res.json({
      success: true,
      message: 'Transaction deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get dashboard summary, charts, and recent transactions
 * @route   GET /api/transactions/dashboard
 * @access  Private
 */
const getDashboardSummary = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const allTransactions = await Transaction.find({ user: userId }).sort({ date: -1 });

    let totalIncome = 0;
    let totalExpenses = 0;

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    let currentMonthIncome = 0;
    let currentMonthExpenses = 0;

    const expenseByCategory = {};
    const monthlyMap = {};

    // Initialize last 6 months
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(currentYear, currentMonth - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      monthlyMap[key] = {
        key,
        month: `${MONTH_NAMES[d.getMonth()]} ${String(d.getFullYear()).slice(-2)}`,
        income: 0,
        expense: 0,
        savings: 0,
      };
    }

    allTransactions.forEach((tx) => {
      const d = new Date(tx.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;

      if (tx.type === 'income') {
        totalIncome += tx.amount;
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
          currentMonthIncome += tx.amount;
        }
        if (monthlyMap[key]) {
          monthlyMap[key].income += tx.amount;
        }
      } else {
        totalExpenses += tx.amount;
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
          currentMonthExpenses += tx.amount;
        }
        expenseByCategory[tx.category] = (expenseByCategory[tx.category] || 0) + tx.amount;
        if (monthlyMap[key]) {
          monthlyMap[key].expense += tx.amount;
        }
      }
    });

    const monthlyChart = Object.values(monthlyMap).map((m) => ({
      ...m,
      savings: Math.max(0, m.income - m.expense),
    }));

    const categoryBreakdown = Object.entries(expenseByCategory)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    const availableBalance = totalIncome - totalExpenses;
    const totalSavings = Math.max(0, availableBalance);

    res.json({
      success: true,
      data: {
        summary: {
          totalIncome,
          totalExpenses,
          availableBalance,
          totalSavings,
          savingsRate: totalIncome > 0 ? Number(((totalSavings / totalIncome) * 100).toFixed(1)) : 0,
        },
        monthlyOverview: {
          month: MONTH_NAMES[currentMonth],
          income: currentMonthIncome,
          expenses: currentMonthExpenses,
          net: currentMonthIncome - currentMonthExpenses,
        },
        monthlyChart,
        categoryBreakdown,
        recentTransactions: allTransactions.slice(0, 6),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get detailed analytics with optional date range
 * @route   GET /api/transactions/analytics
 * @access  Private
 */
const getAnalytics = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const filter = { user: req.user._id };
    const dateRange = buildDateFilter(startDate, endDate);
    if (dateRange) {
      filter.date = dateRange;
    }

    const transactions = await Transaction.find(filter).sort({ date: 1 });

    const monthlyMap = {};
    const expenseCategories = {};
    const incomeCategories = {};
    const dailyMap = {};

    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach((tx) => {
      const d = new Date(tx.date);
      const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const dayKey = d.toISOString().split('T')[0];

      if (!monthlyMap[monthKey]) {
        monthlyMap[monthKey] = {
          month: `${MONTH_NAMES[d.getMonth()]} ${String(d.getFullYear()).slice(-2)}`,
          income: 0,
          expense: 0,
          savings: 0,
        };
      }
      if (!dailyMap[dayKey]) {
        dailyMap[dayKey] = { date: dayKey, income: 0, expense: 0 };
      }

      if (tx.type === 'income') {
        totalIncome += tx.amount;
        monthlyMap[monthKey].income += tx.amount;
        dailyMap[dayKey].income += tx.amount;
        incomeCategories[tx.category] = (incomeCategories[tx.category] || 0) + tx.amount;
      } else {
        totalExpenses += tx.amount;
        monthlyMap[monthKey].expense += tx.amount;
        dailyMap[dayKey].expense += tx.amount;
        expenseCategories[tx.category] = (expenseCategories[tx.category] || 0) + tx.amount;
      }
    });

    const monthlyComparison = Object.values(monthlyMap).map((m) => ({
      ...m,
      savings: m.income - m.expense,
    }));

    const spendingTrends = Object.values(dailyMap).slice(-30);

    const categoryWiseExpenses = Object.entries(expenseCategories)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    const incomeDistribution = Object.entries(incomeCategories)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    res.json({
      success: true,
      data: {
        totals: {
          totalIncome,
          totalExpenses,
          netSavings: totalIncome - totalExpenses,
          transactionCount: transactions.length,
        },
        monthlyComparison,
        spendingTrends,
        categoryWiseExpenses,
        incomeDistribution,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getDashboardSummary,
  getAnalytics,
};
