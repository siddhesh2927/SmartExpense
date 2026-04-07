import Expense from "../models/Expense.js";

export const addExpense = async (req, res) => {
  try {
    const expenseDate = new Date(req.body.date);
    const now = new Date();
    
    // Check if it's a future month relative to now
    const currentMonthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    
    if (expenseDate > currentMonthEnd) {
      return res.status(400).json({ 
        message: "Real-time Enforcement: You cannot record expenses for future months. Focus on planning your budget instead!" 
      });
    }

    const expense = await Expense.create({
      userId: req.user,
      amount: req.body.amount,
      category: req.body.category,
      date: req.body.date,
      note: req.body.note,
    });

    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: "Error adding expense" });
  }
};

export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Error fetching expenses" });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({ _id: req.params.id, userId: req.user });
    if (!expense) {
      return res.status(404).json({ message: "Expense not found or unauthorized" });
    }
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting expense" });
  }
};