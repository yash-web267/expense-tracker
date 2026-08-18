import { body, param, query } from 'express-validator';
import {
  ALL_CATEGORIES,
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  MAX_LIMIT,
  SORT_FIELDS,
  SORT_ORDERS,
  TRANSACTION_TYPES,
} from '../constants/categories.js';
import { MAX_AMOUNT } from '../constants/transaction.js';

const validateCategoryMatchesType = (category, { req }) => {
  const type = req.body.type;
  if (!type || !category) return true;

  const validCategories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  if (!validCategories.includes(category)) {
    throw new Error(`Category must be valid for ${type} transactions`);
  }
  return true;
};

const validateDateRange = (endDate, { req }) => {
  if (req.query?.startDate && endDate && new Date(endDate) < new Date(req.query.startDate)) {
    throw new Error('endDate must be on or after startDate');
  }
  if (req.body?.startDate && endDate && new Date(endDate) < new Date(req.body.startDate)) {
    throw new Error('endDate must be on or after startDate');
  }
  return true;
};

const amountValidator = (field) =>
  body(field)
    .optional({ values: 'null' })
    .isFloat({ min: 0.01, max: MAX_AMOUNT })
    .withMessage(`Amount must be between 0.01 and ${MAX_AMOUNT}`);

export const createTransactionValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Title must be between 2 and 100 characters'),
  body('amount')
    .notEmpty()
    .withMessage('Amount is required')
    .isFloat({ min: 0.01, max: MAX_AMOUNT })
    .withMessage(`Amount must be between 0.01 and ${MAX_AMOUNT}`),
  body('type')
    .notEmpty()
    .withMessage('Type is required')
    .isIn(TRANSACTION_TYPES)
    .withMessage('Type must be either income or expense'),
  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isIn(ALL_CATEGORIES)
    .withMessage('Invalid category')
    .custom(validateCategoryMatchesType),
  body('date')
    .optional()
    .isISO8601()
    .withMessage('Date must be a valid ISO 8601 date'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
];

export const updateTransactionValidator = [
  param('id').isMongoId().withMessage('Invalid transaction ID'),
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isLength({ min: 2, max: 100 })
    .withMessage('Title must be between 2 and 100 characters'),
  amountValidator('amount'),
  body('type')
    .optional()
    .isIn(TRANSACTION_TYPES)
    .withMessage('Type must be either income or expense'),
  body('category')
    .optional()
    .isIn(ALL_CATEGORIES)
    .withMessage('Invalid category')
    .custom(validateCategoryMatchesType),
  body('date')
    .optional()
    .isISO8601()
    .withMessage('Date must be a valid ISO 8601 date'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
  body().custom((_value, { req }) => {
    const allowed = ['title', 'amount', 'type', 'category', 'date', 'description'];
    const hasUpdate = allowed.some((key) => req.body[key] !== undefined);
    if (!hasUpdate) {
      throw new Error('At least one field is required to update');
    }
    return true;
  }),
];

export const transactionIdValidator = [
  param('id').isMongoId().withMessage('Invalid transaction ID'),
];

export const listTransactionsValidator = [
  query('type')
    .optional()
    .isIn(TRANSACTION_TYPES)
    .withMessage('Type must be either income or expense'),
  query('category')
    .optional()
    .isIn(ALL_CATEGORIES)
    .withMessage('Invalid category'),
  query('search')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('search must be between 1 and 100 characters'),
  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('startDate must be a valid ISO 8601 date'),
  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('endDate must be a valid ISO 8601 date')
    .custom(validateDateRange),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage(`page must be an integer >= ${DEFAULT_PAGE}`)
    .toInt(),
  query('limit')
    .optional()
    .isInt({ min: 1, max: MAX_LIMIT })
    .withMessage(`limit must be between 1 and ${MAX_LIMIT}`)
    .toInt(),
  query('sortBy')
    .optional()
    .isIn(SORT_FIELDS)
    .withMessage(`sortBy must be one of: ${SORT_FIELDS.join(', ')}`),
  query('sortOrder')
    .optional()
    .isIn(SORT_ORDERS)
    .withMessage(`sortOrder must be one of: ${SORT_ORDERS.join(', ')}`),
];

export default {
  createTransactionValidator,
  updateTransactionValidator,
  transactionIdValidator,
  listTransactionsValidator,
};
