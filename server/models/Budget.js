import mongoose from "mongoose";

const budgetSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    month: {
      type: Number, // 0-11
      required: true
    },
    year: {
      type: Number,
      required: true
    },
    total: {
      type: Number,
      required: true,
      default: 0
    },
    isYearly: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Ensure one budget per month/year OR one yearly budget per year
budgetSchema.index({ userId: 1, month: 1, year: 1, isYearly: 1 }, { unique: true });

export default mongoose.model("Budget", budgetSchema);
