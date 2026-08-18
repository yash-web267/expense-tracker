export const INCOME_CATEGORIES = [
  'salary',
  'freelance',
  'investments',
  'gifts',
  'other_income',
];

export const EXPENSE_CATEGORIES = [
  'food',
  'transport',
  'housing',
  'utilities',
  'entertainment',
  'healthcare',
  'shopping',
  'education',
  'other_expense',
];

export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

export const TRANSACTION_TYPES = ['income', 'expense'];

export const SORT_FIELDS = ['date', 'amount', 'createdAt'];
export const SORT_ORDERS = ['asc', 'desc'];

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 100;
