import * as dashboardService from '../services/dashboardService.js';

// @desc    Get dashboard summary
// @route   GET /api/dashboard/summary
// @access  Private
export const getSummary = async (req, res, next) => {
  try {
    const summary = await dashboardService.getDashboardSummary();
    res.status(200).json({
      success: true,
      data: summary,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get category-wise totals
// @route   GET /api/dashboard/category
// @access  Private
export const getCategoryTotals = async (req, res, next) => {
  try {
    const categories = await dashboardService.getCategoryWiseTotals();
    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get monthly trends
// @route   GET /api/dashboard/trends
// @access  Private
export const getTrends = async (req, res, next) => {
  try {
    const trends = await dashboardService.getMonthlyTrends();
    res.status(200).json({
      success: true,
      data: trends,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get recent transactions
// @route   GET /api/dashboard/recent
// @access  Private
export const getRecent = async (req, res, next) => {
  try {
    const recent = await dashboardService.getRecentTransactions();
    res.status(200).json({
      success: true,
      data: recent,
    });
  } catch (error) {
    next(error);
  }
};
