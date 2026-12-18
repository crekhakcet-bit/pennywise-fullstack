const DEFAULT_CATEGORIES = [
  // Income categories
  { name: 'Salary', type: 'income', color: '#10b981', icon: 'Briefcase', isDefault: true },
  { name: 'Freelance', type: 'income', color: '#06b6d4', icon: 'Laptop', isDefault: true },
  { name: 'Investments', type: 'income', color: '#8b5cf6', icon: 'TrendingUp', isDefault: true },
  { name: 'Rental', type: 'income', color: '#3b82f6', icon: 'Home', isDefault: true },
  { name: 'Other Income', type: 'income', color: '#14b8a6', icon: 'PlusCircle', isDefault: true },
  // Expense categories
  { name: 'Housing', type: 'expense', color: '#6366f1', icon: 'Home', isDefault: true },
  { name: 'Food & Dining', type: 'expense', color: '#f59e0b', icon: 'Utensils', isDefault: true },
  { name: 'Transportation', type: 'expense', color: '#ec4899', icon: 'Car', isDefault: true },
  { name: 'Utilities', type: 'expense', color: '#0ea5e9', icon: 'Zap', isDefault: true },
  { name: 'Healthcare', type: 'expense', color: '#ef4444', icon: 'HeartPulse', isDefault: true },
  { name: 'Entertainment', type: 'expense', color: '#a855f7', icon: 'Film', isDefault: true },
  { name: 'Shopping', type: 'expense', color: '#f97316', icon: 'ShoppingBag', isDefault: true },
  { name: 'Education', type: 'expense', color: '#22c55e', icon: 'GraduationCap', isDefault: true },
  { name: 'Other Expense', type: 'expense', color: '#64748b', icon: 'Tag', isDefault: true },
];

module.exports = DEFAULT_CATEGORIES;
