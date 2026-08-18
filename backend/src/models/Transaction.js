import mongoose from 'mongoose';
import {
  ALL_CATEGORIES,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  TRANSACTION_TYPES,
} from '../constants/categories.js';
import { MAX_AMOUNT } from '../constants/transaction.js';

const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [2, 'Title must be at least 2 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0'],
      max: [MAX_AMOUNT, `Amount cannot exceed ${MAX_AMOUNT}`],
    },
    type: {
      type: String,
      required: [true, 'Transaction type is required'],
      enum: {
        values: TRANSACTION_TYPES,
        message: 'Type must be either income or expense',
      },
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ALL_CATEGORIES,
        message: 'Invalid category',
      },
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
      default: Date.now,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

transactionSchema.pre('validate', function validateCategoryForTypeHook(next) {
  if (this.type === 'income' && !INCOME_CATEGORIES.includes(this.category)) {
    this.invalidate('category', 'Category must be a valid income category');
  }

  if (this.type === 'expense' && !EXPENSE_CATEGORIES.includes(this.category)) {
    this.invalidate('category', 'Category must be a valid expense category');
  }

  next();
});

transactionSchema.index({ user: 1, date: -1 });
transactionSchema.index({ user: 1, type: 1, date: -1 });
transactionSchema.index({ user: 1, category: 1 });
transactionSchema.index({ user: 1, amount: -1 });
transactionSchema.index({ user: 1, createdAt: -1 });
transactionSchema.index({ user: 1, title: 'text', description: 'text' });

const Transaction = mongoose.model('Transaction', transactionSchema);

export default Transaction;
