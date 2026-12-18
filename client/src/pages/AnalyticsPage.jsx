import { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import AppLayout from '../components/AppLayout';
import { transactionAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatters';

const COLORS = ['#8b5cf6', '#10b981', '#06b6d4', '#f59e0b', '#ec4899', '#6366f1', '#ef4444'];

export default function AnalyticsPage() {
  const { user } = useAuth();
  const currency = user?.currency || 'USD';

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAnalytics = async (s = startDate, e = endDate) => {
    setLoading(true);
    setError('');
    try {
      const res = await transactionAPI.getAnalytics({
        startDate: s || undefined,
        endDate: e || undefined,
      });
      setData(res.data);
    } catch (err) {
      setError(err.message || 'Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const applyPreset = (days) => {
    if (!days) {
      setStartDate('');
      setEndDate('');
      loadAnalytics('', '');
      return;
    }
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days);
    const s = start.toISOString().split('T')[0];
    const e = end.toISOString().split('T')[0];
    setStartDate(s);
    setEndDate(e);
    loadAnalytics(s, e);
  };

  const totals = data?.totals || { totalIncome: 0, totalExpenses: 0, netSavings: 0, transactionCount: 0 };
  const monthlyComparison = data?.monthlyComparison || [];
  const spendingTrends = data?.spendingTrends || [];
  const categoryWiseExpenses = data?.categoryWiseExpenses || [];
  const incomeDistribution = data?.incomeDistribution || [];

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Analytics</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Deep-dive into your income streams, spending habits, and savings velocity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => applyPreset(30)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              30D
            </button>
            <button
              onClick={() => applyPreset(180)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              6M
            </button>
            <button
              onClick={() => applyPreset(null)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              All
            </button>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            />
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            />
            <button
              onClick={() => loadAnalytics()}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white cursor-pointer"
            >
              Apply
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-500 text-sm">
            {error}
          </div>
        )}

        {/* Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card rounded-2xl p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Period Income</p>
            <p className="text-2xl font-bold text-emerald-500 tabular-nums mt-1">
              {formatCurrency(totals.totalIncome, currency)}
            </p>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Period Expenses</p>
            <p className="text-2xl font-bold text-rose-500 tabular-nums mt-1">
              {formatCurrency(totals.totalExpenses, currency)}
            </p>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Net Savings</p>
            <p className="text-2xl font-bold text-violet-500 tabular-nums mt-1">
              {formatCurrency(totals.netSavings, currency)}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="glass-card rounded-2xl p-12 text-center text-slate-500">
            Loading analytics...
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Monthly Income vs Expenses */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-base font-semibold mb-4">Monthly Income vs Expenses</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyComparison}>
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
                    <Legend />
                    <Bar dataKey="income" name="Income" fill="#10b981" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="expense" name="Expenses" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Savings Overview */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-base font-semibold mb-4">Savings Overview</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyComparison}>
                    <defs>
                      <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                      </linearGradient>
                    </defs>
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
                    <Area
                      type="monotone"
                      dataKey="savings"
                      name="Net Savings"
                      stroke="#06b6d4"
                      strokeWidth={2.5}
                      fill="url(#savingsGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Spending Trends */}
            <div className="glass-card rounded-2xl p-6 lg:col-span-2">
              <h2 className="text-base font-semibold mb-4">Daily Spending & Income Trends</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={spendingTrends}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" vertical={false} />
                    <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        border: '1px solid rgba(148,163,184,0.2)',
                        borderRadius: '12px',
                        color: '#f8fafc',
                      }}
                    />
                    <Area type="monotone" dataKey="income" name="Income" stroke="#10b981" fill="#10b981" fillOpacity={0.15} />
                    <Area type="monotone" dataKey="expense" name="Expenses" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.15} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category-wise Expenses */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-base font-semibold mb-4">Category-Wise Expenses</h2>
              {categoryWiseExpenses.length === 0 ? (
                <p className="text-sm text-slate-500 py-12 text-center">No expense data in range.</p>
              ) : (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryWiseExpenses}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={3}
                      >
                        {categoryWiseExpenses.map((entry, idx) => (
                          <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(val) => formatCurrency(val, currency)} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* Income Distribution */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-base font-semibold mb-4">Income Distribution</h2>
              {incomeDistribution.length === 0 ? (
                <p className="text-sm text-slate-500 py-12 text-center">No income data in range.</p>
              ) : (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={incomeDistribution}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={3}
                      >
                        {incomeDistribution.map((entry, idx) => (
                          <Cell key={entry.name} fill={COLORS[(idx + 1) % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(val) => formatCurrency(val, currency)} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
