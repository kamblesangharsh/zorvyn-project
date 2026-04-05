import Record from '../models/Record.js';
import mongoose from 'mongoose';

export const getDashboardSummary = async () => {
  const summary = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: null,
        totalIncome: {
          $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] }
        },
        totalExpenses: {
          $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] }
        }
      }
    },
    {
      $project: {
        _id: 0,
        totalIncome: 1,
        totalExpenses: 1,
        netBalance: { $subtract: ['$totalIncome', '$totalExpenses'] }
      }
    }
  ]);

  return summary[0] || { totalIncome: 0, totalExpenses: 0, netBalance: 0 };
};

export const getCategoryWiseTotals = async () => {
  const categories = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: { type: '$type', category: '$category' },
        totalAmount: { $sum: '$amount' }
      }
    },
    {
      $group: {
        _id: '$_id.type',
        categories: {
          $push: {
            category: '$_id.category',
            total: '$totalAmount'
          }
        }
      }
    }
  ]);

  return categories;
};

export const getMonthlyTrends = async () => {
  const trends = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type'
        },
        totalAmount: { $sum: '$amount' }
      }
    },
    {
      $sort: { '_id.year': 1, '_id.month': 1 }
    },
    {
      $group: {
        _id: { year: '$_id.year', month: '$_id.month' },
        income: {
          $sum: { $cond: [{ $eq: ['$_id.type', 'income'] }, '$totalAmount', 0] }
        },
        expenses: {
          $sum: { $cond: [{ $eq: ['$_id.type', 'expense'] }, '$totalAmount', 0] }
        }
      }
    },
    {
      $project: {
        _id: 0,
        year: '$_id.year',
        month: '$_id.month',
        income: 1,
        expenses: 1,
        balance: { $subtract: ['$income', '$expenses'] }
      }
    }
  ]);

  return trends;
};

export const getRecentTransactions = async (limit = 5) => {
  return await Record.find({ isDeleted: false })
    .populate('createdBy', 'name')
    .sort('-createdAt')
    .limit(limit);
};
