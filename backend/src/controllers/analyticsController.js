import * as analyticsService from '../services/analyticsService.js';
import { DEFAULT_RECENT_LIMIT } from '../constants/analytics.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getOverview = asyncHandler(async (req, res) => {
  const overview = await analyticsService.getOverview(req.user._id, req.query);

  res.status(200).json({
    success: true,
    data: { overview },
  });
});

export const getMonthly = asyncHandler(async (req, res) => {
  const monthly = await analyticsService.getMonthlyAnalytics(
    req.user._id,
    req.query
  );

  res.status(200).json({
    success: true,
    data: { monthly },
  });
});

export const getYearly = asyncHandler(async (req, res) => {
  const yearly = await analyticsService.getYearlyAnalytics(
    req.user._id,
    req.query
  );

  res.status(200).json({
    success: true,
    data: { yearly },
  });
});

export const getCategoryBreakdown = asyncHandler(async (req, res) => {
  const breakdown = await analyticsService.getCategoryBreakdown(
    req.user._id,
    req.query.type,
    req.query
  );

  res.status(200).json({
    success: true,
    data: { breakdown },
  });
});

export const getRecent = asyncHandler(async (req, res) => {
  const limit = req.query.limit || DEFAULT_RECENT_LIMIT;
  const recentTransactions = await analyticsService.getRecentTransactions(
    req.user._id,
    limit
  );

  res.status(200).json({
    success: true,
    data: { recentTransactions },
  });
});

export const getDashboard = asyncHandler(async (req, res) => {
  const dashboard = await analyticsService.getDashboard(
    req.user._id,
    req.query
  );

  res.status(200).json({
    success: true,
    data: { dashboard },
  });
});

export default {
  getOverview,
  getMonthly,
  getYearly,
  getCategoryBreakdown,
  getRecent,
  getDashboard,
};
