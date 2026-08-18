import Transaction from '../models/Transaction.js';
import ApiError from '../utils/ApiError.js';
import {
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
} from '../constants/categories.js';
import { TRANSACTION_FIELDS } from '../constants/transaction.js';
import { buildTransactionFilter } from '../utils/buildTransactionFilter.js';
import { pick } from '../utils/helpers.js';
import { validateCategoryForType } from '../utils/categoryValidation.js';

export const createTransaction = async (userId, data) => {
  const payload = pick(data, TRANSACTION_FIELDS);
  validateCategoryForType(payload.type, payload.category);

  const transaction = await Transaction.create({
    ...payload,
    user: userId,
  });

  return transaction;
};

export const getTransactions = async (userId, query) => {
  const page = query.page || DEFAULT_PAGE;
  const limit = query.limit || DEFAULT_LIMIT;
  const sortBy = query.sortBy || 'date';
  const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

  const filter = buildTransactionFilter(userId, query);
  const skip = (page - 1) * limit;
  const sort = { [sortBy]: sortOrder };

  const [transactions, total] = await Promise.all([
    Transaction.find(filter).sort(sort).skip(skip).limit(limit),
    Transaction.countDocuments(filter),
  ]);

  return {
    transactions,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
};

export const getTransactionById = async (userId, transactionId) => {
  const transaction = await Transaction.findOne({
    _id: transactionId,
    user: userId,
  });

  if (!transaction) {
    throw new ApiError(404, 'Transaction not found');
  }

  return transaction;
};

export const updateTransaction = async (userId, transactionId, updates) => {
  const transaction = await getTransactionById(userId, transactionId);
  const payload = pick(updates, TRANSACTION_FIELDS);

  if (Object.keys(payload).length === 0) {
    throw new ApiError(400, 'At least one field is required to update');
  }

  const nextType = payload.type ?? transaction.type;
  const nextCategory = payload.category ?? transaction.category;
  validateCategoryForType(nextType, nextCategory);

  Object.assign(transaction, payload);
  await transaction.save();

  return transaction;
};

export const deleteTransaction = async (userId, transactionId) => {
  const transaction = await Transaction.findOneAndDelete({
    _id: transactionId,
    user: userId,
  });

  if (!transaction) {
    throw new ApiError(404, 'Transaction not found');
  }

  return transaction;
};

export const getTransactionSummary = async (userId, query) => {
  const filter = buildTransactionFilter(userId, query);

  const summary = await Transaction.aggregate([
    { $match: filter },
    {
      $group: {
        _id: '$type',
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
  ]);

  const income = summary.find((s) => s._id === 'income') || { total: 0, count: 0 };
  const expense = summary.find((s) => s._id === 'expense') || { total: 0, count: 0 };

  return {
    totalIncome: income.total,
    totalExpenses: expense.total,
    balance: income.total - expense.total,
    incomeCount: income.count,
    expenseCount: expense.count,
    income: income.total,
    expense: expense.total,
  };
};

export default {
  createTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
  getTransactionSummary,
};
