import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  Sun,
  Moon,
  Layers,
  PieChart,
  Download,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from 'recharts';
import Logo from '../components/Logo';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const PREVIEW_DATA = [
  { month: 'Jul', income: 5200, expense: 3100 },
  { month: 'Aug', income: 5800, expense: 3400 },
  { month: 'Sep', income: 5400, expense: 2900 },
  { month: 'Oct', income: 6400, expense: 3250 },
  { month: 'Nov', income: 6900, expense: 3600 },
  { month: 'Dec', income: 7500, expense: 3420 },
];

const FEATURES = [
  {
    icon: BarChart3,
    title: 'Real-Time Cashflow Analytics',
    description:
      'Visualize monthly income vs. expenses, spending trends, and savings velocity with interactive Recharts.',
  },
  {
    icon: Layers,
    title: 'Custom Category Engine',
    description:
      'Start with smart default categories or create color-coded custom income and expense buckets.',
  },
  {
    icon: ShieldCheck,
    title: 'Bank-Grade Data Isolation',
    description:
      'JWT authentication, bcrypt password hashing, and strict user-scoped MongoDB queries.',
  },
  {
    icon: PieChart,
    title: 'Category Breakdown',
    description:
      'Spot where every dollar goes with instant pie charts and date-range filtered reports.',
  },
  {
    icon: Download,
    title: 'One-Click CSV Export',
    description:
      'Filter, sort, and export your transaction ledger to CSV anytime for tax prep or spreadsheets.',
  },
  {
    icon: Sparkles,
    title: 'Multi-Currency & Themes',
    description:
      'Switch seamlessly between USD, EUR, GBP, INR, and more with crafted light and dark modes.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Create Your Account',
    description: 'Sign up in seconds. Your workspace is automatically seeded with default categories.',
  },
  {
    step: '02',
    title: 'Log Income & Expenses',
    description: 'Record transactions with categories, dates, and descriptions—or edit anytime.',
  },
  {
    step: '03',
    title: 'Track & Optimize',
    description: 'Monitor your net balance, savings rate, and monthly trends from your live dashboard.',
  },
];

const TECH_STACK = [
  'React 19',
  'Vite',
  'Tailwind CSS',
  'Recharts',
  'Node.js',
  'Express.js',
  'MongoDB Atlas',
  'JWT Auth',
];

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-slate-100 overflow-x-hidden">
      {/* Ambient Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#070b14]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#features" className="hover:text-violet-500 transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-violet-500 transition-colors">
              How It Works
            </a>
            <a href="#tech-stack" className="hover:text-violet-500 transition-colors">
              Tech Stack
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-violet-600" />
              )}
            </button>

            {user ? (
              <Link
                to="/dashboard"
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/25 transition-all"
              >
                Open Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/25 transition-all"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-600 dark:text-violet-300 border border-violet-500/20">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Modern Personal Finance Intelligence</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Take Control of{' '}
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-emerald-400 bg-clip-text text-transparent">
              Your Money.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            Pennywise brings clarity to your personal finances. Track income, categorize expenses,
            uncover spending trends, and grow your savings from one sleek, distraction-free command center.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={user ? '/dashboard' : '/register'}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white shadow-xl shadow-violet-500/25 transition-all hover:-translate-y-0.5"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              onClick={scrollToFeatures}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-all cursor-pointer"
            >
              <span>Explore Features</span>
            </button>
          </div>
        </div>

        {/* Animated Financial Dashboard Preview */}
        <div className="mt-16 relative">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-violet-600/30 via-emerald-500/20 to-violet-600/30 blur-xl opacity-70" />
          <div className="relative glass-card rounded-3xl p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-rose-500" />
                <div className="h-3 w-3 rounded-full bg-amber-400" />
                <div className="h-3 w-3 rounded-full bg-emerald-500" />
                <span className="ml-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Pennywise Live Overview
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
                <TrendingUp className="h-3.5 w-3.5" />
                +18.4% Savings Rate
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
              <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400">Total Income</p>
                <p className="text-2xl font-bold tabular-nums mt-1 text-emerald-500">$7,500.00</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400">Total Expenses</p>
                <p className="text-2xl font-bold tabular-nums mt-1 text-rose-500">$3,420.00</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400">Available Balance</p>
                <p className="text-2xl font-bold tabular-nums mt-1 text-violet-500">$4,080.00</p>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PREVIEW_DATA}>
                  <defs>
                    <linearGradient id="previewIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="previewExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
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
                    dataKey="income"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#previewIncome)"
                  />
                  <Area
                    type="monotone"
                    dataKey="expense"
                    stroke="#8b5cf6"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#previewExpense)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Everything you need to master your cashflow
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Designed with the precision of modern fintech tools—fast, keyboard-friendly, and insightful.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="glass-card rounded-2xl p-6 hover:-translate-y-1 transition-all duration-200"
            >
              <div className="h-11 w-11 rounded-xl bg-violet-500/15 text-violet-500 flex items-center justify-center mb-4">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">How It Works</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Go from scattered spreadsheets to complete financial clarity in three steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item) => (
            <div key={item.step} className="glass-card rounded-2xl p-6 relative">
              <span className="text-4xl font-extrabold text-violet-500/20">{item.step}</span>
              <h3 className="text-lg font-semibold mt-2 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section id="tech-stack" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass-card rounded-3xl p-8 sm:p-10 text-center">
          <h2 className="text-2xl font-bold mb-3">Built with a Modern Full-Stack Architecture</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            Production-ready MERN stack with JWT security and responsive data visualization.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo size="sm" />
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Pennywise — Income & Expense Tracker. Built for smart personal finance.
          </p>
        </div>
      </footer>
    </div>
  );
}
