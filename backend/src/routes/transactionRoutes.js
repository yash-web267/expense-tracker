import { Router } from 'express';
import * as transactionController from '../controllers/transactionController.js';
import { protect } from '../middleware/auth.js';
import validate from '../middleware/validate.js';
import {
  createTransactionValidator,
  listTransactionsValidator,
  transactionIdValidator,
  updateTransactionValidator,
} from '../validators/transactionValidator.js';

const router = Router();

router.use(protect);

router.get('/categories', transactionController.getCategories);
router.get('/summary', listTransactionsValidator, validate, transactionController.getSummary);

router
  .route('/')
  .get(listTransactionsValidator, validate, transactionController.getTransactions)
  .post(createTransactionValidator, validate, transactionController.createTransaction);

router
  .route('/:id')
  .get(transactionIdValidator, validate, transactionController.getTransaction)
  .put(updateTransactionValidator, validate, transactionController.updateTransaction)
  .delete(transactionIdValidator, validate, transactionController.deleteTransaction);

export default router;
