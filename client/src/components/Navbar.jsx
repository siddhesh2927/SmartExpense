import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { logout, fetchProfile } from '../store/authSlice';
import { LogOut, Wallet, ChevronLeft, ChevronRight, User, ChevronDown, BarChart3, Settings, Play } from 'lucide-react';
import { fetchDashboardStats, setDate } from '../store/statsSlice';
import ProfileModal from './ProfileModal';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { selectedMonth, selectedYear } = useSelector((state) => state.stats);
  
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);
  const [profileTab, setProfileTab] = React.useState('identity');
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);

  const isDashboard = location.pathname === '/dashboard';

  const openProfile = (tab) => {
    setProfileTab(tab);
    setIsProfileOpen(true);
    setIsDropdownOpen(false);
  };

  React.useEffect(() => {
    if (isAuthenticated && !user) {
      dispatch(fetchProfile());
    }
  }, [isAuthenticated, user, dispatch]);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const getUserInitial = () => {
    if (user?.name) return user.name.charAt(0).toUpperCase();
    return 'U';
  };

  const handlePrevMonth = () => {
    let newMonth = selectedMonth - 1;
    let newYear = selectedYear;
    if (newMonth < 0) {
      newMonth = 11;
      newYear -= 1;
    }
    dispatch(setDate({ month: newMonth, year: newYear }));
    dispatch(fetchDashboardStats({ month: newMonth, year: newYear }));
  };

  const handleNextMonth = () => {
    let newMonth = selectedMonth + 1;
    let newYear = selectedYear;
    if (newMonth > 11) {
      newMonth = 0;
      newYear += 1;
    }
    dispatch(setDate({ month: newMonth, year: newYear }));
    dispatch(fetchDashboardStats({ month: newMonth, year: newYear }));
  };

  return (
    <>
      <nav 
        aria-label="Main Navigation" 
        className={`px-6 py-4 flex items-center justify-between gap-4 sticky top-0 z-50 transition-all duration-500 ${
          isDashboard 
            ? 'bg-slate-900 text-white border-b border-slate-800 shadow-2xl shadow-slate-900/20' 
            : 'bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
        }`}
      >
        {/* 1. App Name (Left) */}
        <div 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-xl font-bold cursor-pointer group"
        >
          <div className={`${isDashboard ? 'bg-indigo-500' : 'bg-indigo-600'} p-1.5 rounded-lg text-white shadow-lg group-hover:scale-110 transition-transform`}>
            <Wallet size={20} />
          </div>
          <div className="flex flex-col">
            <span className={`leading-none ${isDashboard ? 'text-white' : 'bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700'}`}>
              BudgetMitra
            </span>
            {isDashboard && (
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mt-1 animate-pulse">
                Command Center
              </span>
            )}
          </div>
        </div>

        {/* 2. Month Selector (Center) - Only on Dashboard */}
        {isAuthenticated && isDashboard ? (
          <div className="flex items-center gap-4 bg-slate-800/50 px-4 py-2 rounded-2xl border border-slate-700 shadow-inner overflow-hidden">
            <button 
              onClick={handlePrevMonth}
              className="p-1 hover:bg-slate-700 rounded-lg transition-all text-slate-400 hover:text-white"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex flex-col items-center min-w-[120px]">
              <span className="text-sm font-bold text-white">{months[selectedMonth]}</span>
              <span className="text-[10px] font-medium text-slate-400 leading-none">{selectedYear}</span>
            </div>
            <button 
              onClick={handleNextMonth}
              className="p-1 hover:bg-slate-700 rounded-lg transition-all text-slate-400 hover:text-white"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-8">
             <button onClick={() => navigate('/')} className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors">Home</button>
             <button onClick={() => navigate('/?scroll=features')} className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors">Features</button>
             <button onClick={() => navigate('/?scroll=about')} className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors">About</button>
          </div>
        )}

        {/* 3. User Avatar Dropdown (Right) or Login/Use Tool */}
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`flex items-center gap-3 p-1.5 pr-3 rounded-full transition-all border border-transparent group ${
                  isDashboard ? 'hover:bg-slate-800 hover:border-slate-700' : 'hover:bg-slate-50 hover:border-slate-100'
                }`}
              >
                <div className={`w-9 h-9 ${isDashboard ? 'bg-indigo-500' : 'bg-indigo-600'} rounded-full flex items-center justify-center text-white font-black text-sm shadow-md group-hover:scale-105 transition-transform`}>
                  {getUserInitial()}
                </div>
                <div className="hidden md:flex flex-col items-start text-left">
                  <span className={`text-xs font-bold leading-none mb-1 ${isDashboard ? 'text-white' : 'text-slate-900'}`}>{user?.name || 'User'}</span>
                  <span className="text-[10px] font-medium text-slate-400 leading-none">Free Account</span>
                </div>
                <ChevronDown size={14} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''} ${isDashboard ? 'text-slate-500' : 'text-slate-400'}`} />
              </button>

              {isDropdownOpen && (
                <div className={`absolute right-0 mt-2 w-64 rounded-2xl shadow-2xl border py-2 z-50 animate-fade-in origin-top-right ${
                  isDashboard ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                }`}>
                  <div className={`px-4 py-3 border-b mb-1 ${isDashboard ? 'border-slate-800' : 'border-slate-50'}`}>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Signed in as</p>
                    <p className={`text-sm font-bold truncate ${isDashboard ? 'text-white' : 'text-slate-900'}`}>{user?.email}</p>
                  </div>
                  
                  <button 
                    onClick={() => { navigate('/dashboard'); setIsDropdownOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold transition-colors ${
                      isDashboard ? 'text-slate-300 hover:bg-slate-800 hover:text-indigo-400' : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                    }`}
                  >
                    <BarChart3 size={18} />
                    Command Center
                  </button>

                  <button 
                    onClick={() => openProfile('identity')}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold transition-colors ${
                      isDashboard ? 'text-slate-300 hover:bg-slate-800 hover:text-indigo-400' : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                    }`}
                  >
                    <User size={18} />
                    My Profile
                  </button>

                  <div className={`h-px my-1 mx-2 ${isDashboard ? 'bg-slate-800' : 'bg-slate-50'}`}></div>
                  
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-red-500 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut size={18} />
                    Deauthorize Session
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/login')}
                className="hidden sm:block text-sm font-bold text-slate-600 hover:text-indigo-600 px-4 py-2 transition-colors"
              >
                Log In
              </button>
              <button 
                onClick={() => navigate('/signup')}
                className="hidden sm:block text-sm font-bold text-indigo-600 hover:text-indigo-700 px-4 py-2 transition-colors border border-indigo-100 rounded-xl hover:bg-indigo-50"
              >
                Sign Up
              </button>
              {/* Removed 'Use Tool' button */}
            </div>
          )}
        </div>
      </nav>

      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} initialTab={profileTab} />
    </>
  );
};

export default Navbar;
