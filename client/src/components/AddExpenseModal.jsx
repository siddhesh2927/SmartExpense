import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addExpense } from '../store/expenseSlice';
import { fetchDashboardStats } from '../store/statsSlice';
import Modal from './Modal';
import ExpenseForm from './ExpenseForm';

const AddExpenseModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.expenses);
  const { selectedMonth, selectedYear } = useSelector((state) => state.stats);

  const handleSubmit = async (data) => {
    const resultAction = await dispatch(addExpense(data));
    if (addExpense.fulfilled.match(resultAction)) {
      // Refresh analytics to include new data
      dispatch(fetchDashboardStats({ month: selectedMonth, year: selectedYear }));
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Transaction">
      {error && <div className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded-xl border border-red-100">{error}</div>}
      <div className={loading ? 'opacity-50 pointer-events-none' : ''}>
        <ExpenseForm onSubmit={handleSubmit} />
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/20 backdrop-blur-[1px] rounded-xl z-20">
            <div className="bg-white/90 px-6 py-3 rounded-full shadow-2xl border border-indigo-100 flex items-center gap-3">
              <div className="w-5 h-5 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="font-bold text-indigo-600">Processing...</span>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default AddExpenseModal;
