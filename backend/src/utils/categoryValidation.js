import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from '../constants/categories.js';
import ApiError from './ApiError.js';

export const validateCategoryForType = (type, category) => {
  if (type === 'income' && !INCOME_CATEGORIES.includes(category)) {
    throw new ApiError(400, 'Category must be a valid income category');
  }

  if (type === 'expense' && !EXPENSE_CATEGORIES.includes(category)) {
    throw new ApiError(400, 'Category must be a valid expense category');
  }
};

export default validateCategoryForType;
