import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../store/authSlice';
import { fetchYearlyStats } from '../store/statsSlice';
import { updateBudget, fetchBudget } from '../store/budgetSlice';
import Modal from './Modal';
import { User, BarChart3, Settings, Save, TrendingUp, Target, Shield, Zap, ArrowRight, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';

const ProfileModal = ({ isOpen, onClose, initialTab = 'identity' }) => {
  const dispatch = useDispatch();
  const { user, loading: authLoading } = useSelector((state) => state.auth);
  const { yearlyData, selectedYear } = useSelector((state) => state.stats);
  const [activeTab, setActiveTab] = useState(initialTab);
  
  // Form States
  const [name, setName] = useState('');
  const [yearlyBudget, setYearlyBudget] = useState(0);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      dispatch(fetchYearlyStats(selectedYear));
    }
  }, [initialTab, isOpen, selectedYear, dispatch]);

  useEffect(() => {
    if (user) setName(user.name);
  }, [user]);

  useEffect(() => {
    if (yearlyData) setYearlyBudget(yearlyData.yearlyBudget || 0);
  }, [yearlyData]);

  const handleUpdateName = async (e) => {
    e.preventDefault();
    await dispatch(updateProfile(name));
    triggerToast();
  };

  const handleUpdateYearlyBudget = async (e) => {
    e.preventDefault();
    await dispatch(updateBudget({ 
      total: Number(yearlyBudget), 
      year: selectedYear, 
      isYearly: true 
    }));
    dispatch(fetchYearlyStats(selectedYear));
    triggerToast();
  };

  const triggerToast = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const chartData = monthNames.map((name, index) => {
    const monthStat = yearlyData?.monthlyTrend?.find(m => m.month === index + 1);
    return {
      name,
      amount: monthStat ? monthStat.amount : 0
    };
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="BudgetMitra Identity Control" maxWidth="max-w-6xl">
      <div className="flex flex-col md:flex-row h-[700px] bg-white rounded-b-3xl overflow-hidden relative w-full min-w-[900px]">
        
        {/* Modern Toast Notification */}
        {showToast && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[60] bg-slate-900 text-white px-6 py-3 rounded-full text-xs font-black shadow-2xl animate-slide-down flex items-center gap-2">
            <Zap size={14} className="text-indigo-400" />
            CHANGES COMMITTED TO SYSTEM
          </div>
        )}

        {/* Professional Minimalist Sidebar */}
        <div className="w-full md:w-64 bg-slate-50 border-r border-slate-100 flex flex-col p-6">
          <div className="mb-10 pl-2">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Global Access</p>
            <h4 className="text-sm font-black text-slate-900">Account Intel</h4>
          </div>
          
          <nav className="flex-grow space-y-1.5">
            {[
              { id: 'identity', label: 'Identity Settings', icon: User },
              { id: 'analytics', label: 'Annual Intel', icon: Activity },
              { id: 'settings', label: 'Strategic Goal', icon: Target },
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[13px] font-bold transition-all duration-300 ${activeTab === tab.id ? 'bg-white text-indigo-600 shadow-sm border border-slate-100' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100/50'}`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto px-4 py-4 bg-white rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Secure</span>
            </div>
          </div>
        </div>

        {/* High-Performance Content Area */}
        <div className="flex-grow overflow-y-auto p-10 bg-white">
          {activeTab === 'identity' && (
            <div className="space-y-12 animate-fade-in max-w-xl">
              <header>
                <h3 className="text-2xl font-black text-slate-900 leading-none">Global Identification</h3>
                <p className="text-sm text-slate-400 mt-2 font-medium">Manage how you are identified across the BudgetMitra grid.</p>
              </header>

              <form onSubmit={handleUpdateName} className="space-y-8">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Entity Name</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl p-4 text-slate-900 font-bold focus:bg-white focus:border-indigo-600 outline-none transition-all placeholder-slate-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">System Identifier</label>
                    <div className="w-full bg-slate-100/50 border-2 border-slate-50 rounded-2xl p-4 text-slate-400 font-bold select-none cursor-not-allowed">
                      {user?.email}
                    </div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={authLoading}
                  className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-sm flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 disabled:opacity-50"
                >
                  <Save size={18} />
                  {authLoading ? 'UPDATING...' : 'SAVE CHANGES'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-10 animate-fade-in">
              <header className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 leading-none">{selectedYear} Cumulative Intel</h3>
                  <p className="text-sm text-slate-400 mt-2 font-medium">Holistic review of your annual financial throughput.</p>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900 p-8 rounded-[32px] text-white shadow-xl shadow-slate-200">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4">Gross Expenditure</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black tracking-tighter">₹{yearlyData?.yearlyTotal?.toLocaleString()}</span>
                  </div>
                </div>

                <div className="bg-white border border-slate-100 p-8 rounded-[32px] shadow-sm">
                  <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] mb-4">Strategic Budget</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black tracking-tighter text-slate-900">₹{yearlyData?.yearlyBudget?.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="border border-slate-100 p-8 rounded-[40px] space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Monthly Spending Intensity</h4>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11, fontWeight: 700, fill: '#cbd5e1'}} />
                      <Tooltip 
                        cursor={{fill: '#f8fafc'}}
                        contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}}
                      />
                      <Bar dataKey="amount" radius={[8, 8, 8, 8]}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.amount > 0 ? '#4f46e5' : '#f1f5f9'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {yearlyData?.topCategory && (
                <div className="flex items-center gap-5 bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100/50">
                  <div className="p-4 bg-white rounded-2xl text-indigo-600 shadow-sm">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Concentrated Resource Use</p>
                    <p className="text-sm font-bold text-slate-900 leading-tight">Peak allocation detected in <span className="underline decoration-indigo-200 underline-offset-4">{yearlyData.topCategory.name}</span> with representing footprint of ₹{yearlyData.topCategory.value.toLocaleString()}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-12 animate-fade-in max-w-2xl">
              <header>
                <h3 className="text-2xl font-black text-slate-900 leading-none">Annual Projection Limit</h3>
                <p className="text-sm text-slate-400 mt-2 font-medium">Establish a strategic ceiling for the entire {selectedYear} fiscal year.</p>
              </header>

              <form onSubmit={handleUpdateYearlyBudget} className="space-y-10">
                <div className="bg-slate-50 p-10 rounded-[48px] border border-slate-100 relative group transition-all duration-300 hover:border-indigo-200">
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-white rounded-2xl text-indigo-600 shadow-sm">
                        <Target size={24} />
                      </div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Yearly Goal Allocation</p>
                    </div>
                    <div className="flex items-baseline gap-4">
                      <span className="text-5xl font-black text-slate-300">₹</span>
                      <input 
                        type="number" 
                        value={yearlyBudget}
                        onChange={(e) => setYearlyBudget(e.target.value)}
                        className="w-full bg-transparent text-6xl font-black text-slate-900 outline-none placeholder-slate-200 tabular-nums"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full bg-slate-900 text-white py-6 rounded-[32px] font-black text-lg hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 active:scale-[0.98]"
                >
                  AUTHORIZE STRATEGIC CEILING
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default ProfileModal;
