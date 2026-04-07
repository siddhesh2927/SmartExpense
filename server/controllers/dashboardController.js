import Expense from "../models/Expense.js";
import Budget from "../models/Budget.js";
import mongoose from "mongoose";

export const getDashboardStats = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user);
    
    // Default to current month and year if not specified
    const now = new Date();
    const month = req.query.month ? parseInt(req.query.month) : now.getMonth();
    const year = req.query.year ? parseInt(req.query.year) : now.getFullYear();

    // Define the date range for the selected month
    const startDate = new Date(year, month, 1);
    const endDate = new Date(year, month + 1, 1);

    const matchQuery = { 
      userId: userId, 
      date: { $gte: startDate, $lt: endDate } 
    };

    // 1. Get Category Breakdown using Aggregation
    const stats = await Expense.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
        },
      },
      {
        $project: {
          _id: 0,
          name: "$_id",
          value: "$total",
        },
      },
    ]);

    // 5. Get Daily Expenses aggregation for the specific month
    const dailyStats = await Expense.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
          total: { $sum: "$amount" },
        },
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          _id: 0,
          date: "$_id",
          amount: "$total",
        },
      },
    ]);

    // 6. Calculate Total Expense Sum
    const totalExpense = stats.reduce((acc, curr) => acc + curr.value, 0);

    // 7. Get Recent 5 Expenses for this month
    const recentExpenses = await Expense.find(matchQuery)
      .sort({ date: -1 })
      .limit(5);

    // 8. Get User's Monthly Budget
    const userBudget = await Budget.findOne({ 
      userId: userId, 
      month: month, 
      year: year, 
      isYearly: false 
    });
    const totalBudget = userBudget ? userBudget.total : 0;

    // 9. Structure the Response
    res.json({
      totalExpense,
      totalBudget,
      remainingBudget: totalBudget - totalExpense,
      categoryData: stats,
      dailyData: dailyStats,
      recentExpenses,
      selectedMonth: month,
      selectedYear: year,
      isFuture: startDate > now
    });
  } catch (error) {
    console.error("Dashboard API Error:", error);
    res.status(500).json({ message: "Error generating dashboard stats" });
  }
};

export const getYearlyStats = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user);
    const year = parseInt(req.query.year) || new Date().getFullYear();

    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year + 1, 0, 1);

    const matchQuery = { 
      userId: userId, 
      date: { $gte: startDate, $lt: endDate } 
    };

    // 1. Monthly Trend Across the Year
    const monthlyTrend = await Expense.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: { $month: "$date" },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          _id: 0,
          month: "$_id", // 1-12
          amount: "$total"
        }
      }
    ]);

    // 2. Total Yearly Spending
    const yearlyTotal = monthlyTrend.reduce((acc, curr) => acc + curr.amount, 0);

    // 3. Category Breakdown for the Year
    const categoryStats = await Expense.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      },
      { $sort: { total: -1 } },
      {
        $project: {
          _id: 0,
          name: "$_id",
          value: "$total"
        }
      }
    ]);

    // 4. Get Yearly Budget
    const yearBudget = await Budget.findOne({
      userId: userId,
      year: year,
      month: -1,
      isYearly: true
    });

    res.json({
      yearlyTotal,
      yearlyBudget: yearBudget ? yearBudget.total : 0,
      monthlyTrend,
      categoryStats,
      topCategory: categoryStats[0] || null
    });
  } catch (error) {
    console.error("Yearly Stats Error:", error);
    res.status(500).json({ message: "Error generating yearly analytics" });
  }
};
