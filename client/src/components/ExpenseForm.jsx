import React from 'react';

const ExpenseForm = ({ onSubmit }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Convert amount to a number for the API
    if (data.amount) {
      data.amount = Number(data.amount);
    }
    
    onSubmit(data);
    e.target.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="amount-input" className="block text-sm font-medium text-slate-700 mb-1.5">Amount (₹)</label>
        <input 
          id="amount-input"
          name="amount" 
          type="number" 
          required 
          placeholder="e.g. 100" 
          className="w-full border border-slate-300 rounded-xl p-2.5 text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>
      <div>
        <label htmlFor="category-select" className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
        <select 
          id="category-select"
          name="category" 
          required 
          className="w-full border border-slate-300 rounded-xl p-2.5 text-slate-800 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all bg-white"
        >
          <option value="">Select a category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Utilities">Utilities</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="date-input" className="block text-sm font-medium text-slate-700 mb-1.5">Date</label>
        <input 
          id="date-input"
          name="date" 
          type="date" 
          required 
          className="w-full border border-slate-300 rounded-xl p-2.5 text-slate-800 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>
      <div>
        <label htmlFor="note-input" className="block text-sm font-medium text-slate-700 mb-1.5">Note</label>
        <input 
          id="note-input"
          name="note" 
          type="text" 
          placeholder="e.g. Dinner with friends" 
          className="w-full border border-slate-300 rounded-xl p-2.5 text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>
      <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold py-3 rounded-xl hover:from-indigo-700 hover:to-violet-700 hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 transform hover:-translate-y-0.5 mt-2">
        Add Expense
      </button>
    </form>
  );
};

export default ExpenseForm;
