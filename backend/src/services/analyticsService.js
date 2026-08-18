import Transaction from '../models/Transaction.js';
import {
  DEFAULT_RECENT_LIMIT,
  MONTH_NAMES,
} from '../constants/analytics.js';
import { buildTransactionFilter, buildYearDateRange, toObjectId } from '../utils/buildTransactionFilter.js';

const parseTypeTotals = (results) => {
  const income = results.find((r) => r._id === 'income') || { total: 0, count: 0 };
  const expense = results.find((r) => r._id === 'expense') || { total: 0, count: 0 };

  return {
    totalIncome: income.total,
    totalExpenses: expense.total,
    balance: income.total - expense.total,
    incomeCount: income.count,
    expenseCount: expense.count,
  };
};

const formatMonthlyResults = (results) => {
  const monthlyMap = new Map();

  results.forEach(({ _id, total, count }) => {
    const key = `${_id.year}-${String(_id.month).padStart(2, '0')}`;

    if (!monthlyMap.has(key)) {
      monthlyMap.set(key, {
        year: _id.year,
        month: _id.month,
        monthName: MONTH_NAMES[_id.month - 1],
        income: 0,
        expenses: 0,
        incomeCount: 0,
        expenseCount: 0,
      });
    }

    const entry = monthlyMap.get(key);

    if (_id.type === 'income') {
      entry.income = total;
      entry.incomeCount = count;
    } else {
      entry.expenses = total;
      entry.expenseCount = count;
    }

    entry.balance = entry.income - entry.expenses;
  });

  return Array.from(monthlyMap.values()).sort(
    (a, b) => a.year - b.year || a.month - b.month
  );
};

const formatYearlyResults = (results) => {
  const yearlyMap = new Map();

  results.forEach(({ _id, total, count }) => {
    if (!yearlyMap.has(_id.year)) {
      yearlyMap.set(_id.year, {
        year: _id.year,
        income: 0,
        expenses: 0,
        incomeCount: 0,
        expenseCount: 0,
      });
    }

    const entry = yearlyMap.get(_id.year);

    if (_id.type === 'income') {
      entry.income = total;
      entry.incomeCount = count;
    } else {
      entry.expenses = total;
      entry.expenseCount = count;
    }

    entry.balance = entry.income - entry.expenses;
  });

  return Array.from(yearlyMap.values()).sort((a, b) => a.year - b.year);
};

const formatCategoryResults = (results) =>
  results
    .map(({ _id, total, count }) => ({
      category: _id,
      total,
      count,
      percentage: 0,
    }))
    .sort((a, b) => b.total - a.total);

const applyCategoryPercentages = (categories, grandTotal) => {
  if (grandTotal <= 0) return categories;

  return categories.map((item) => ({
    ...item,
    percentage: Math.round((item.total / grandTotal) * 10000) / 100,
  }));
};

export const getOverview = async (userId, query = {}) => {
  const matchStage = buildTransactionFilter(userId, query);

  const results = await Transaction.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: '$type',
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
  ]);

  return parseTypeTotals(results);
};

export const getMonthlyAnalytics = async (userId, query = {}) => {
  const matchStage = buildTransactionFilter(userId, query);

  if (query.year) {
    matchStage.date = buildYearDateRange(query.year);
  }

  const results = await Transaction.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type',
        },
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  return formatMonthlyResults(results);
};

export const getYearlyAnalytics = async (userId, query = {}) => {
  const matchStage = buildTransactionFilter(userId, query);

  const results = await Transaction.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          type: '$type',
        },
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1 } },
  ]);

  return formatYearlyResults(results);
};

export const getCategoryBreakdown = async (userId, type, query = {}) => {
  const matchStage = buildTransactionFilter(userId, { ...query, type });

  const results = await Transaction.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: '$category',
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    { $sort: { total: -1 } },
  ]);

  const categories = formatCategoryResults(results);
  const grandTotal = categories.reduce((sum, item) => sum + item.total, 0);

  return {
    type,
    grandTotal,
    categories: applyCategoryPercentages(categories, grandTotal),
  };
};

export const getRecentTransactions = async (userId, limit = DEFAULT_RECENT_LIMIT) => {
  return Transaction.find({ user: toObjectId(userId) })
    .sort({ date: -1, createdAt: -1 })
    .limit(limit)
    .lean();
};

export const getDashboard = async (userId, query = {}) => {
  const userObjectId = toObjectId(userId);
  const matchStage = buildTransactionFilter(userId, {
    startDate: query.startDate,
    endDate: query.endDate,
  });
  const recentLimit = query.recentLimit || DEFAULT_RECENT_LIMIT;
  const currentYear = query.year || new Date().getFullYear();

  const monthlyMatchStage = {
    user: userObjectId,
    date: buildYearDateRange(currentYear),
  };

  const [facetResults, recentTransactions] = await Promise.all([
    Transaction.aggregate([
      { $match: matchStage },
      {
        $facet: {
          overview: [
            {
              $group: {
                _id: '$type',
                total: { $sum: '$amount' },
                count: { $sum: 1 },
              },
            },
          ],
          monthly: [
            { $match: monthlyMatchStage },
            {
              $group: {
                _id: {
                  year: { $year: '$date' },
                  month: { $month: '$date' },
                  type: '$type',
                },
                total: { $sum: '$amount' },
                count: { $sum: 1 },
              },
            },
            { $sort: { '_id.year': 1, '_id.month': 1 } },
          ],
          yearly: [
            {
              $group: {
                _id: {
                  year: { $year: '$date' },
                  type: '$type',
                },
                total: { $sum: '$amount' },
                count: { $sum: 1 },
              },
            },
            { $sort: { '_id.year': 1 } },
          ],
          expensesByCategory: [
            { $match: { type: 'expense' } },
            {
              $group: {
                _id: '$category',
                total: { $sum: '$amount' },
                count: { $sum: 1 },
              },
            },
            { $sort: { total: -1 } },
          ],
          incomeByCategory: [
            { $match: { type: 'income' } },
            {
              $group: {
                _id: '$category',
                total: { $sum: '$amount' },
                count: { $sum: 1 },
              },
            },
            { $sort: { total: -1 } },
          ],
        },
      },
    ]),
    getRecentTransactions(userId, recentLimit),
  ]);

  const facets = facetResults[0];
  const overview = parseTypeTotals(facets.overview);

  const expenseCategories = formatCategoryResults(facets.expensesByCategory);
  const incomeCategories = formatCategoryResults(facets.incomeByCategory);

  return {
    overview,
    monthly: formatMonthlyResults(facets.monthly),
    yearly: formatYearlyResults(facets.yearly),
    categoryBreakdown: {
      expenses: applyCategoryPercentages(
        expenseCategories,
        overview.totalExpenses
      ),
      income: applyCategoryPercentages(incomeCategories, overview.totalIncome),
    },
    recentTransactions,
  };
};

export default {
  getOverview,
  getMonthlyAnalytics,
  getYearlyAnalytics,
  getCategoryBreakdown,
  getRecentTransactions,
  getDashboard,
};
