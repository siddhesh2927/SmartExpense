import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../store/authSlice';
import { useNavigate, Link } from 'react-router-dom';
import Card from '../components/Card';
import { Wallet, UserPlus, Mail, Lock, User as UserIcon } from 'lucide-react';

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleSignup = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    const resultAction = await dispatch(registerUser(data));
    if (registerUser.fulfilled.match(resultAction)) {
      navigate('/'); // Redirect to login on success
    }
  };

  return (
    <section className="flex items-center justify-center py-20 px-6 animate-fade-in">
      <div className="w-full max-w-[440px]">
        <header className="flex flex-col items-center mb-10 text-center">
          <div className="bg-indigo-600 p-4 rounded-[28px] text-white shadow-2xl shadow-indigo-200 mb-6 group hover:scale-110 transition-transform duration-500">
            <Wallet size={36} />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-2">BudgetMitra</h1>
          <p className="text-slate-500 font-bold tracking-tight">Join the financial intelligence grid.</p>
        </header>

        <Card className="p-10 rounded-[40px] shadow-2xl shadow-slate-200 border-none bg-white">
          <div className="mb-8">
            <h2 className="text-xl font-black text-slate-900 mb-1">Create Account</h2>
            <p className="text-sm text-slate-400 font-medium">Initialize your financial control protocol.</p>
          </div>

          {error && (
            <div className="mb-6 bg-red-50 border border-red-100 p-4 rounded-2xl text-red-600 text-xs font-black tracking-wide text-center animate-shake">
              {error.toUpperCase()}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Identity Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                  <UserIcon size={18} />
                </div>
                <input 
                  name="name"
                  type="text" 
                  required 
                  className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl p-4 pl-12 text-slate-900 font-bold focus:bg-white focus:border-indigo-600 outline-none transition-all placeholder:text-slate-300" 
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Registration Email</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                  <Mail size={18} />
                </div>
                <input 
                  name="email"
                  type="email" 
                  required 
                  className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl p-4 pl-12 text-slate-900 font-bold focus:bg-white focus:border-indigo-600 outline-none transition-all placeholder:text-slate-300" 
                  placeholder="name@system.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Secure Passkey</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                  <Lock size={18} />
                </div>
                <input 
                  name="password"
                  type="password" 
                  required 
                  className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl p-4 pl-12 text-slate-900 font-bold focus:bg-white focus:border-indigo-600 outline-none transition-all placeholder:text-slate-300" 
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-slate-900 text-white font-black py-5 rounded-[24px] hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-[0.98] flex items-center justify-center gap-3"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <UserPlus size={20} />
                  INITIALIZE ACCOUNT
                </>
              )}
            </button>
          </form>

          <footer className="mt-10 pt-8 border-t border-slate-50 text-center">
            <p className="text-sm font-bold text-slate-400">
              Already have an account? <Link to="/login" className="text-indigo-600 hover:text-indigo-700 underline underline-offset-4 decoration-2 decoration-indigo-100 hover:decoration-indigo-300 transition-all">Sign In</Link>
            </p>
          </footer>
        </Card>

        <div className="mt-10 text-center">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">BudgetMitra Secure Protocol v2.4</p>
        </div>
      </div>
    </section>
  );
};

export default Signup;