import React from 'react';
import { Wallet, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-100 bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        <div className="space-y-4 max-w-sm">
          <div className="flex items-center justify-center md:justify-start gap-2 text-lg font-bold text-slate-900">
            <div className="bg-indigo-600 p-1 rounded-md text-white">
              <Wallet size={18} />
            </div>
            BudgetMitra
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">
            Your personal finance companion for an industry-level tracking experience. 
            Smart analytics, precise filtering, and zero-navigation efficiency.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-2 text-slate-400">
          <p className="text-sm font-medium flex items-center gap-1.5">
            Crafted with <Heart size={14} className="text-red-400 fill-red-400" /> for financial freedom
          </p>
          <p className="text-xs">&copy; {new Date().getFullYear()} BudgetMitra. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
