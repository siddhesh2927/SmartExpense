import React, { useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Play, ArrowRight, BarChart3, Shield, Zap, Wallet, CheckCircle2 } from 'lucide-react';
import Card from '../components/Card';
import dashboardMockup from '../assets/dashboard_mockup.png'; // I will copy the image to assets

const Homepage = () => {
  const navigate = useNavigate();
  const location = useLocation();
    // Scroll to section if query param is present
    useEffect(() => {
      const params = new URLSearchParams(location.search);
      const scroll = params.get('scroll');
      if (scroll === 'features' && featuresRef.current) {
        featuresRef.current.scrollIntoView({ behavior: 'smooth' });
      } else if (scroll === 'about' && aboutRef.current) {
        aboutRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, [location.search]);
  const featuresRef = useRef(null);
  const aboutRef = useRef(null);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const handleUseTool = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  const features = [
    {
      icon: <BarChart3 size={24} />,
      title: "Smart Analytics",
      description: "Visual logic hubs that transform raw transaction data into actionable financial intelligence."
    },
    {
      icon: <Shield size={24} />,
      title: "Secure Protocol",
      description: "Industry-standard authentication and data isolation to keep your financial grid private."
    },
    {
      icon: <Zap size={24} />,
      title: "Real-time Sync",
      description: "Zero-latency updates across your dashboard for immediate expense tracking and auditing."
    }
  ];

  const scrollToSection = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-slate-50 overflow-hidden">
      {/* 1. Hero Section */}
      <section className="relative pt-20 pb-32 px-6 lg:pt-32 lg:pb-48">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-fade-in-up">
            {/* Clean, minimal badge removed for simplicity */}
            
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[0.9]">
              Effortless Expense Tracking
            </h1>
            <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-lg">
              Track, analyze, and optimize your finances with a modern, secure, and intuitive dashboard.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleUseTool}
                className="bg-indigo-600 text-white font-bold py-4 px-8 rounded-2xl shadow-lg hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all text-lg flex items-center justify-center gap-3"
              >
                Get Started
              </button>
            </div>

            {/* Removed testimonials and extra trust signals for a cleaner look */}
          </div>

          <div className="relative group animate-fade-in-right">
            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-violet-500/20 rounded-[40px] blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
            <Card className="p-2 bg-slate-900/5 backdrop-blur-sm border-slate-200/50 rounded-[40px] shadow-2xl relative overflow-hidden group-hover:-translate-y-2 transition-transform duration-500">
              <img 
                src={dashboardMockup} 
                alt="BudgetMitra Dashboard Protocol" 
                className="rounded-[32px] shadow-inner"
              />
            </Card>
          </div>
        </div>
      </section>

      {/* 2. Features Grid */}
      <section ref={featuresRef} className="py-20 px-6 bg-white border-y border-slate-100">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Features</h2>
            <p className="text-slate-500 font-medium">Everything you need for modern personal finance management.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:shadow-lg transition-all group">
                <div className="w-12 h-12 bg-white rounded-xl shadow flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 font-medium">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Section */}
      <section ref={aboutRef} className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-black text-slate-900">About BudgetMitra</h2>
          <p className="text-lg text-slate-500 font-medium leading-relaxed">
            BudgetMitra is a modern, secure, and user-friendly platform for managing your personal finances. Our mission is to empower you with clarity and control over your expenses.
          </p>
        </div>
      </section>

      {/* 4. Final CTA */}
      {/* Clean CTA removed for minimalism */}
    </div>
  );
};

export default Homepage;
