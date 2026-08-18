import { Router } from 'express';
import * as analyticsController from '../controllers/analyticsController.js';
import { protect } from '../middleware/auth.js';
import validate from '../middleware/validate.js';
import {
  categoryValidator,
  dashboardValidator,
  monthlyValidator,
  overviewValidator,
  recentValidator,
  yearlyValidator,
} from '../validators/analyticsValidator.js';

const router = Router();

router.use(protect);

router.get(
  '/dashboard',
  dashboardValidator,
  validate,
  analyticsController.getDashboard
);
router.get(
  '/overview',
  overviewValidator,
  validate,
  analyticsController.getOverview
);
router.get(
  '/monthly',
  monthlyValidator,
  validate,
  analyticsController.getMonthly
);
router.get(
  '/yearly',
  yearlyValidator,
  validate,
  analyticsController.getYearly
);
router.get(
  '/categories',
  categoryValidator,
  validate,
  analyticsController.getCategoryBreakdown
);
router.get(
  '/recent',
  recentValidator,
  validate,
  analyticsController.getRecent
);

export default router;
