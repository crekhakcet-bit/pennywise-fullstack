import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import AppLayout from '../components/AppLayout';
import TransactionModal from '../components/TransactionModal';
import { transactionAPI, categoryAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, formatDate } from '../utils/formatters';

const PIE_COLORS = ['#8b5cf6', '#10b981', '#06b6d4', '#f59e0b', '#ec4899', '#6366f1', '#ef4444'];

export default function DashboardPage() {
  const { user } = useAuth();
  const currency = user?.currency || 'USD';

  const [dashboard, setDashboard] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    try {
      setError('');
      const [dashRes, catRes] = await Promise.all([
        transactionAPI.getDashboard(),
        categoryAPI.getAll(),
      ]);
      setDashboard(dashRes.data);
      setCategories(catRes.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddTransaction = async (payload) => {
    setSubmitting(true);
    try {
      await transactionAPI.create(payload);
      setModalOpen(false);
      await loadData();
    } catch (err) {
      setError(err.message || 'Failed to add transaction');
    } finally {
      setSubmitting(false);
    }
  };

  const summary = dashboard?.summary || {
    totalIncome: 0,
    totalExpenses: 0,
    availableBalance: 0,
    totalSavings: 0,
    savingsRate: 0,
  };
  const monthlyOverview = dashboard?.monthlyOverview || {
    month: '',
    income: 0,
    expenses: 0,
    net: 0,
  };
  const monthlyChart = dashboard?.monthlyChart || [];
  const categoryBreakdown = dashboard?.categoryBreakdown || [];
  const recentTransactions = dashboard?.recentTransactions || [];

  const statCards = [
    {
      label: 'Total Income',
      value: formatCurrency(summary.totalIncome, currency),
      icon: TrendingUp,
      accent: 'text-emerald-500 bg-emerald-500/10',
    },
    {
      label: 'Total Expenses',
      value: formatCurrency(summary.totalExpenses, currency),
      icon: TrendingDown,
      accent: 'text-rose-500 bg-rose-500/10',
    },
    {
      label: 'Available Balance',
      value: formatCurrency(summary.availableBalance, currency),
      icon: Wallet,
      accent: 'text-violet-500 bg-violet-500/10',
    },
    {
      label: 'Total Savings',
      value: formatCurrency(summary.totalSavings, currency),
      sub: `${summary.savingsRate}% savings rate`,
      icon: PiggyBank,
      accent: 'text-cyan-500 bg-cyan-500/10',
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Welcome back, {user?.name?.split(' ')[0]}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Here&apos;s your real-time financial overview.
            </p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/25 transition-all cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Transaction</span>
          </button>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-500 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="glass-card rounded-2xl p-6 h-32 animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {statCards.map(({ label, value, sub, icon: Icon, accent }) => (
                <div key={label} className="glass-card rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {label}
                    </span>
                    <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${accent}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold tabular-nums mt-3">{value}</p>
                  {sub && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{sub}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Monthly Income vs Expense */}
              <div className="lg:col-span-2 glass-card rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-base font-semibold">Monthly Income vs Expenses</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Last 6 months cashflow comparison
                    </p>
                  </div>
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyChart}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" vertical={false} />
                      <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          border: '1px solid rgba(148,163,184,0.2)',
                          borderRadius: '12px',
                          color: '#f8fafc',
                        }}
                      />
                      <Bar dataKey="income" name="Income" fill="#10b981" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="expense" name="Expenses" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Expense Category Pie Chart */}
              <div className="glass-card rounded-2xl p-6 flex flex-col">
                <h2 className="text-base font-semibold">Expense Breakdown</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  Spending by category
                </p>

                {categoryBreakdown.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400 text-center py-10">
                    No expense data yet. Add an expense to see your breakdown.
                  </div>
                ) : (
                  <>
                    <div className="h-52 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={categoryBreakdown}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={80}
                            paddingAngle={3}
                          >
                            {categoryBreakdown.map((entry, idx) => (
                              <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip
                            formatter={(val) => formatCurrency(val, currency)}
                            contentStyle={{
                              backgroundColor: '#0f172a',
                              border: '1px solid rgba(148,163,184,0.2)',
                              borderRadius: '12px',
                              color: '#f8fafc',
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-4 space-y-2 max-h-32 overflow-y-auto pr-1">
                      {categoryBreakdown.slice(0, 5).map((item, idx) => (
                        <div key={item.name} className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-2.5 w-2.5 rounded-full"
                              style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                            />
                            <span className="truncate max-w-[130px]">{item.name}</span>
                          </div>
                          <span className="font-semibold tabular-nums">
                            {formatCurrency(item.value, currency)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Bottom Row: Recent Transactions & Monthly Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 glass-card rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold">Recent Transactions</h2>
                  <Link
                    to="/transactions"
                    className="text-xs font-semibold text-violet-500 hover:text-violet-400"
                  >
                    View all →
                  </Link>
                </div>

                {recentTransactions.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
                    No transactions recorded yet. Click &ldquo;Add Transaction&rdquo; to get started.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-200 dark:divide-slate-800/80">
                    {recentTransactions.map((tx) => (
                      <div key={tx._id} className="py-3.5 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                              tx.type === 'income'
                                ? 'bg-emerald-500/15 text-emerald-500'
                                : 'bg-rose-500/15 text-rose-500'
                            }`}
                          >
                            {tx.type === 'income' ? (
                              <ArrowUpRight className="h-4 w-4" />
                            ) : (
                              <ArrowDownRight className="h-4 w-4" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">
                              {tx.description || tx.category}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {tx.category} • {formatDate(tx.date)}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-sm font-semibold tabular-nums shrink-0 ${
                            tx.type === 'income' ? 'text-emerald-500' : 'text-rose-500'
                          }`}
                        >
                          {tx.type === 'income' ? '+' : '-'}
                          {formatCurrency(tx.amount, currency)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Monthly Financial Overview */}
              <div className="glass-card rounded-2xl p-6 space-y-5">
                <div>
                  <h2 className="text-base font-semibold">
                    {monthlyOverview.month || 'Current Month'} Overview
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    This month&apos;s net cashflow
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 flex items-center justify-between">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Monthly Income</span>
                    <span className="text-sm font-semibold text-emerald-500 tabular-nums">
                      {formatCurrency(monthlyOverview.income, currency)}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 flex items-center justify-between">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Monthly Expenses</span>
                    <span className="text-sm font-semibold text-rose-500 tabular-nums">
                      {formatCurrency(monthlyOverview.expenses, currency)}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-between">
                    <span className="text-xs font-medium text-violet-600 dark:text-violet-300">
                      Net Cashflow
                    </span>
                    <span className="text-sm font-bold text-violet-600 dark:text-violet-300 tabular-nums">
                      {formatCurrency(monthlyOverview.net, currency)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddTransaction}
        categories={categories}
        submitting={submitting}
      />
    </AppLayout>
  );
}
