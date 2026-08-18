import * as transactionService from '../services/transactionService.js';
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from '../constants/categories.js';
import asyncHandler from '../utils/asyncHandler.js';

export const createTransaction = asyncHandler(async (req, res) => {
  const transaction = await transactionService.createTransaction(
    req.user._id,
    req.body
  );

  res.status(201).json({
    success: true,
    message: 'Transaction created successfully',
    data: { transaction },
  });
});

export const getTransactions = asyncHandler(async (req, res) => {
  const { transactions, pagination } = await transactionService.getTransactions(
    req.user._id,
    req.query
  );

  res.status(200).json({
    success: true,
    data: { transactions, pagination },
  });
});

export const getTransaction = asyncHandler(async (req, res) => {
  const transaction = await transactionService.getTransactionById(
    req.user._id,
    req.params.id
  );

  res.status(200).json({
    success: true,
    data: { transaction },
  });
});

export const updateTransaction = asyncHandler(async (req, res) => {
  const transaction = await transactionService.updateTransaction(
    req.user._id,
    req.params.id,
    req.body
  );

  res.status(200).json({
    success: true,
    message: 'Transaction updated successfully',
    data: { transaction },
  });
});

export const deleteTransaction = asyncHandler(async (req, res) => {
  await transactionService.deleteTransaction(req.user._id, req.params.id);

  res.status(200).json({
    success: true,
    message: 'Transaction deleted successfully',
  });
});

export const getSummary = asyncHandler(async (req, res) => {
  const summary = await transactionService.getTransactionSummary(
    req.user._id,
    req.query
  );

  res.status(200).json({
    success: true,
    data: { summary },
  });
});

export const getCategories = asyncHandler(async (_req, res) => {
  res.status(200).json({
    success: true,
    data: {
      income: INCOME_CATEGORIES,
      expense: EXPENSE_CATEGORIES,
    },
  });
});

export default {
  createTransaction,
  getTransactions,
  getTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
  getCategories,
};
