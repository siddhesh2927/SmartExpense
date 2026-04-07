import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateBudget, fetchBudget } from '../store/budgetSlice';
import { fetchDashboardStats } from '../store/statsSlice';
import Modal from './Modal';
import { Target, Zap, ChevronRight } from 'lucide-react';

const AddBudgetModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { total: currentBudget, loading, error } = useSelector((state) => state.budget);
  const { selectedMonth, selectedYear } = useSelector((state) => state.stats);
  const [amount, setAmount] = useState(0);
  const [success, setSuccess] = useState(false);

  // Fetch the definitive budget for the selected period when the modal opens
  useEffect(() => {
    if (isOpen) {
      dispatch(fetchBudget({ month: selectedMonth, year: selectedYear }));
      setSuccess(false);
    }
  }, [isOpen, selectedMonth, selectedYear, dispatch]);

  // Sync local amount when the definitive budget is loaded
  useEffect(() => {
    setAmount(currentBudget);
  }, [currentBudget]);

  const months = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const resultAction = await dispatch(updateBudget({ 
      total: Number(amount),
      month: selectedMonth,
      year: selectedYear,
      isYearly: false
    }));
    
    if (updateBudget.fulfilled.match(resultAction)) {
      // Refresh dashboard stats to reflect the new budget immediately
      dispatch(fetchDashboardStats({ month: selectedMonth, year: selectedYear }));
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 1000);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Budget Strategy: ${months[selectedMonth]} ${selectedYear}`} maxWidth="max-w-md">
      <div className="space-y-6">
        <header className="space-y-2">
          <p className="text-slate-500 text-sm leading-relaxed">
            Specify your financial threshold for <span className="text-indigo-600 font-bold">{months[selectedMonth]}</span>. This goal will drive your real-time balance calculations.
          </p>
        </header>

        {error && (
          <div className="bg-red-50 border border-red-100 p-4 rounded-2xl text-red-600 text-xs font-bold animate-shake">
            SYSTEM ERROR: {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-slate-50 p-6 rounded-[32px] border border-slate-100 relative group overflow-hidden transition-all duration-300 hover:border-indigo-100">
            <div className="relative z-10 space-y-3">
              <div className="flex items-center gap-2">
                <Target size={16} className="text-indigo-500" />
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Monthly Allocation</label>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-black text-slate-300 select-none">₹</span>
                <input 
                  type="number" 
                  required
                  autoFocus
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-transparent text-5xl font-black text-slate-900 outline-none tabular-nums placeholder-slate-200"
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading || success}
            className={`w-full py-5 rounded-[28px] font-black text-sm tracking-widest flex items-center justify-center gap-3 transition-all transform active:scale-95 shadow-2xl ${success ? 'bg-emerald-500 text-white shadow-emerald-100' : 'bg-slate-900 text-white shadow-slate-200 hover:bg-slate-800'}`}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : success ? (
              <>
                <Zap size={18} fill="currentColor" />
                STRATEGY COMMITTED
              </>
            ) : (
              <>
                COMMIT STRATEGY
                <ChevronRight size={18} />
              </>
            )}
          </button>
        </form>
      </div>
    </Modal>
  );
};

export default AddBudgetModal;
