import { query } from 'express-validator';
import {
  DEFAULT_RECENT_LIMIT,
  MAX_RECENT_LIMIT,
} from '../constants/analytics.js';
import { TRANSACTION_TYPES } from '../constants/categories.js';

const dateRangeValidators = [
  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('startDate must be a valid ISO 8601 date'),
  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('endDate must be a valid ISO 8601 date')
    .custom((endDate, { req }) => {
      if (req.query.startDate && endDate && new Date(endDate) < new Date(req.query.startDate)) {
        throw new Error('endDate must be on or after startDate');
      }
      return true;
    }),
];

export const overviewValidator = [...dateRangeValidators];

export const monthlyValidator = [
  ...dateRangeValidators,
  query('year')
    .optional()
    .isInt({ min: 2000, max: 2100 })
    .withMessage('year must be between 2000 and 2100')
    .toInt(),
];

export const yearlyValidator = [...dateRangeValidators];

export const categoryValidator = [
  ...dateRangeValidators,
  query('type')
    .notEmpty()
    .withMessage('type query parameter is required')
    .isIn(TRANSACTION_TYPES)
    .withMessage('type must be either income or expense'),
];

export const recentValidator = [
  query('limit')
    .optional()
    .isInt({ min: 1, max: MAX_RECENT_LIMIT })
    .withMessage(`limit must be between 1 and ${MAX_RECENT_LIMIT}`)
    .toInt(),
];

export const dashboardValidator = [
  ...dateRangeValidators,
  query('year')
    .optional()
    .isInt({ min: 2000, max: 2100 })
    .withMessage('year must be between 2000 and 2100')
    .toInt(),
  query('recentLimit')
    .optional()
    .isInt({ min: 1, max: MAX_RECENT_LIMIT })
    .withMessage(`recentLimit must be between 1 and ${MAX_RECENT_LIMIT}`)
    .toInt(),
];

export default {
  overviewValidator,
  monthlyValidator,
  yearlyValidator,
  categoryValidator,
  recentValidator,
  dashboardValidator,
};
