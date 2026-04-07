import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  amount: Number,
  category: String,
  date: Date,
  note: String,
});

export default mongoose.model("Expense", expenseSchema);