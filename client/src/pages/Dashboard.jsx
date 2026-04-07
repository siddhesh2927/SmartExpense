import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardStats } from '../store/statsSlice';
import { deleteExpense } from '../store/expenseSlice';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import ChartBox from '../components/ChartBox';
import Footer from '../components/Footer';
import AddExpenseModal from '../components/AddExpenseModal';
import AddBudgetModal from '../components/AddBudgetModal';
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, Calendar, Target, CreditCard, ChevronRight, Receipt } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  
  const { 
    totalExpense, 
    totalBudget, 
    remainingBudget, 
    categoryData, 
    dailyData,
    recentExpenses,
    selectedMonth,
    selectedYear,
    canAddExpense
  } = useSelector((state) => state.stats);
  
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    const loadData = async () => {
      await dispatch(fetchDashboardStats({ month: selectedMonth, year: selectedYear }));
      setInitialLoading(false);
    };
    loadData();
  }, [isAuthenticated, navigate, dispatch, selectedMonth, selectedYear]);

  const handleDeleteExpense = async (id) => {
    if (window.confirm("Delete this transaction?")) {
      await dispatch(deleteExpense(id));
      dispatch(fetchDashboardStats({ month: selectedMonth, year: selectedYear }));
    }
  };

  const getCategoryColor = (cat) => {
    const colors = {
      Food: 'bg-red-100 text-red-600',
      Travel: 'bg-blue-100 text-blue-600',
      Entertainment: 'bg-purple-100 text-purple-600',
      Utilities: 'bg-amber-100 text-amber-600',
      Other: 'bg-slate-100 text-slate-600'
    };
    return colors[cat] || 'bg-slate-100 text-slate-600';
  };

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  if (initialLoading) return (
    <div className="flex-grow flex flex-col items-center justify-center p-6 min-h-[70vh]">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
      <p className="mt-4 text-slate-500 font-bold animate-pulse">Syncing Intelligence...</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-10 group/dashboard font-sans">
      
      {/* 1. Planning Mode Alert */}
        {!canAddExpense && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="bg-amber-100 p-2 rounded-xl text-amber-600">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-sm font-black text-amber-900">Planning Mode Enabled</p>
                <p className="text-xs text-amber-700">You are viewing {months[selectedMonth]} {selectedYear}. Expenses are disabled, but you can plan your budget.</p>
              </div>
            </div>
          </div>
        )}

        {/* 1. Summary Cards (Logic Powered) */}
        <section aria-label="Financial Summary" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-xl transition-all duration-300 border-t-4 border-indigo-500 overflow-hidden group">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600 group-hover:scale-110 transition-transform">
                <CreditCard size={24} />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Expenses</h3>
                <p className="text-3xl font-black text-slate-900">₹{totalExpense?.toLocaleString()}</p>
              </div>
            </div>
          </Card>

          <Card 
            onClick={() => setIsBudgetModalOpen(true)}
            className="hover:shadow-xl transition-all duration-300 border-t-4 border-slate-900 overflow-hidden group cursor-pointer relative"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-slate-100 rounded-2xl text-slate-900 group-hover:scale-110 transition-transform">
                <Target size={24} />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Monthly Goal</h3>
                <p className="text-3xl font-black text-slate-900">₹{totalBudget?.toLocaleString()}</p>
              </div>
            </div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight className="text-slate-300" />
            </div>
          </Card>

          <Card className={`hover:shadow-xl transition-all duration-300 border-t-4 overflow-hidden group ${remainingBudget < 0 ? 'border-red-500 bg-red-50/30' : 'border-emerald-500'}`}>
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-2xl group-hover:scale-110 transition-transform ${remainingBudget < 0 ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                <Calendar size={24} />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Available Balance</h3>
                <p className={`text-3xl font-black ${remainingBudget < 0 ? 'text-red-600' : 'text-emerald-700'}`}>
                  ₹{remainingBudget?.toLocaleString()}
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* 2. Analytical Charts (Visual Brain) */}
        <section aria-label="Analytics Marketplace">
          <header className="mb-6">
            <h2 className="text-xl font-black text-slate-900">Intelligence Hub</h2>
            <p className="text-sm text-slate-500">Visual breakdown of your financial footprint.</p>
          </header>
          <ChartBox categoryData={categoryData} dailyData={dailyData} />
        </section>

        {/* 3. Transaction Hub (Bottom Grid) */}
        <section aria-label="Transaction Audit" className="space-y-6 pb-20">
          <header className="flex justify-between items-end">
            <div>
              <h2 className="text-xl font-black text-slate-900">Recent Transactions</h2>
              <p className="text-sm text-slate-500">Audit trail of your most recent activities.</p>
            </div>
          </header>

          <Card className="px-0 py-0 overflow-hidden shadow-sm border-slate-100">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Details</th>
                    <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Note</th>
                    <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Amount</th>
                    <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentExpenses?.length > 0 ? (
                    recentExpenses.map((exp) => (
                      <tr key={exp._id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="p-5">
                          <div className="flex items-center gap-3">
                            <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter ${getCategoryColor(exp.category)}`}>
                              {exp.category}
                            </span>
                            <div>
                              <p className="text-xs text-slate-400 font-medium">{new Date(exp.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-5 text-slate-600 text-sm font-medium italic truncate max-w-[200px]">
                          "{exp.note || 'No description'}"
                        </td>
                        <td className="p-5 text-right">
                          <span className="text-slate-900 font-black text-lg">₹{exp.amount}</span>
                        </td>
                        <td className="p-5 text-right">
                          <button 
                            onClick={() => handleDeleteExpense(exp._id)}
                            className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="p-20 text-center">
                        <div className="flex flex-col items-center gap-2">
                          <div className="p-4 bg-slate-50 rounded-full text-slate-300">
                            <Receipt size={32} />
                          </div>
                          <p className="text-slate-400 font-medium underline underline-offset-4 decoration-slate-200">No transactions recorded for this period.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </section>
      {/* 4. Floating Action Button (Zero Navigation Flow) */}
      {canAddExpense && (
        <button 
          onClick={() => setIsExpenseModalOpen(true)}
          className="fixed bottom-10 right-10 z-50 bg-indigo-600 w-16 h-16 rounded-3xl text-white shadow-2xl shadow-indigo-300 flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
          title="Add Expense"
        >
          <Plus size={32} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>
      )}

      {/* Modals */}
      <AddExpenseModal isOpen={isExpenseModalOpen} onClose={() => setIsExpenseModalOpen(false)} />
      <AddBudgetModal isOpen={isBudgetModalOpen} onClose={() => setIsBudgetModalOpen(false)} />
    </div>
  );
};

export default Dashboard;