import mongoose from "mongoose";
import Budget from "../models/Budget.js";

export const getBudget = async (req, res) => {
  try {
    const { month, year, isYearly } = req.query;
    const yearly = isYearly === 'true';
    const userId = new mongoose.Types.ObjectId(req.user);
    
    const budgetYear = year !== undefined ? parseInt(year) : new Date().getFullYear();
    const budgetMonth = yearly ? -1 : (month !== undefined ? parseInt(month) : new Date().getMonth());

    const budget = await Budget.findOne({ 
      userId, 
      year: budgetYear, 
      month: budgetMonth, 
      isYearly: yearly 
    });
    res.json(budget || { total: 0 });
  } catch (error) {
    res.status(500).json({ message: "Error fetching budget" });
  }
};

export const updateBudget = async (req, res) => {
  try {
    const { total, month, year, isYearly } = req.body;
    const yearly = isYearly === true;
    const userId = new mongoose.Types.ObjectId(req.user);
    
    const budgetYear = year !== undefined ? parseInt(year) : new Date().getFullYear();
    const budgetMonth = yearly ? -1 : (month !== undefined ? parseInt(month) : new Date().getMonth());

    const filter = { userId, year: budgetYear, month: budgetMonth, isYearly: yearly };

    // 1. Try to find and update existing record
    let budget = await Budget.findOne(filter);
    
    if (budget) {
      budget.total = Number(total);
      await budget.save();
    } else {
      // 2. Create if not found
      try {
        budget = await Budget.create({
          ...filter,
          total: Number(total)
        });
      } catch (createError) {
        // Handle potential race condition where another request created it simultaneously
        if (createError.code === 11000) {
          budget = await Budget.findOneAndUpdate(filter, { total: Number(total) }, { new: true });
        } else {
          throw createError;
        }
      }
    }

    res.json(budget);
  } catch (error) {
    console.error("BUDGET_UPDATE_FAIL:", error);
    let message = "Failed to update budget";
    if (error.code === 11000) {
      message = "A budget for this month already exists.";
    } else if (error.name === "ValidationError") {
      message = error.message;
    }
    res.status(500).json({ message });
  }
};
