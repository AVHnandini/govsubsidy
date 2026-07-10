import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Footer } from '../components/Footer';
import { 
  Search, 
  ArrowRight, 
  TrendingUp, 
  GraduationCap, 
  Home as HomeIcon, 
  Sun, 
  HeartPulse, 
  Sprout, 
  HelpCircle, 
  UserPlus, 
  CheckCircle2, 
  FileText, 
  Compass,
  DollarSign
} from 'lucide-react';
import { motion } from 'motion/react';

export const LandingPage: React.FC = () => {
  const { schemes, stats } = useApp();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Categories', icon: <Compass className="w-5 h-5" /> },
    { id: 'agriculture', label: 'Agriculture', icon: <Sprout className="w-5 h-5" /> },
    { id: 'education', label: 'Education', icon: <GraduationCap className="w-5 h-5" /> },
    { id: 'energy', label: 'Green Energy', icon: <Sun className="w-5 h-5" /> },
    { id: 'housing', label: 'Housing', icon: <HomeIcon className="w-5 h-5" /> },
    { id: 'healthcare', label: 'Healthcare', icon: <HeartPulse className="w-5 h-5" /> },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/schemes?search=${encodeURIComponent(searchQuery)}`);
  };

  const handleCategoryClick = (catId: string) => {
    if (catId === 'all') {
      navigate('/schemes');
    } else {
      navigate(`/schemes?category=${catId}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between" id="landing_page_root">
      {/* Upper Navigation Bar */}
      <header className="sticky top-0 z-40 w-full bg-white shadow-xs border-b border-gray-200">
        <div className="w-full h-1.5 flex">
          <div className="w-1/3 bg-[#FF9933]"></div>
          <div className="w-1/3 bg-white"></div>
          <div className="w-1/3 bg-[#138808]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3.5 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-11 flex flex-col justify-between items-center p-1 bg-sky-50 border border-sky-100 rounded-sm">
              <svg viewBox="0 0 100 120" className="w-full h-full fill-sky-800">
                <path d="M 50 10 C 60 10 65 20 65 30 C 65 35 60 40 50 45 C 40 40 35 35 35 30 C 35 20 40 10 50 10 Z" />
                <rect x="42" y="45" width="16" height="25" rx="2" />
                <circle cx="50" cy="80" r="12" fill="none" stroke="currentColor" strokeWidth="6" />
                <path d="M 50 68 L 50 92 M 38 80 L 62 80" stroke="currentColor" strokeWidth="2" />
                <rect x="25" y="98" width="50" height="8" rx="1" />
              </svg>
            </div>
            <div>
              <span className="text-lg font-bold text-slate-900 tracking-tight">GovGrant</span>
              <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider leading-none">Scheme & Grant Management System</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/schemes" className="text-xs font-semibold text-gray-600 hover:text-blue-800 transition">
              Browse Schemes
            </Link>
            <Link to="/login" className="text-xs font-bold text-white bg-blue-800 hover:bg-blue-900 px-4 py-2 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              Sign In to Portal
            </Link>
            <Link to="/register" className="text-xs font-bold text-gray-700 hover:text-blue-800 bg-gray-100 px-4 py-2 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 hidden sm:inline-block">
              Register (Aadhaar KYC)
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Banner Area */}
      <section className="relative bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white py-16 lg:py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-transparent to-transparent"></div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10"
        >
          
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-3 py-1.5 rounded-full font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Direct Benefit Transfer Active for 2026-27</span>
            </span>

            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              One Portal. <br />
              <span className="text-sky-400">All Government Schemes</span> & Subsidies.
            </h1>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl">
              GovGrant enables citizens to discover eligible grants, file online applications, upload verified credentials, and receive financial assistance directly in their bank accounts with total transparency.
            </p>

            {/* Global Search Bar */}
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 max-w-lg bg-white/5 p-2 rounded-xl backdrop-blur-md border border-white/10">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Enter scheme name, department or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white text-slate-900 rounded-lg text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-sky-400"
                />
              </div>
              <button 
                type="submit" 
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-5 py-2.5 rounded-lg flex items-center justify-center space-x-2 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400 pt-2">
              <span>Popular Search terms:</span>
              <button onClick={() => { setSearchQuery('PM-KISAN'); }} className="text-sky-400 hover:underline">PM-KISAN</button>
              <button onClick={() => { setSearchQuery('Solar Rooftop'); }} className="text-sky-400 hover:underline">Solar Subsidy</button>
              <button onClick={() => { setSearchQuery('Scholarship'); }} className="text-sky-400 hover:underline">Scholarships</button>
            </div>
          </div>

          {/* Quick Info Cards on Right side */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white/5 backdrop-blur-xs border border-white/10 p-5 rounded-2xl"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 text-sky-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-white font-bold text-sm mb-1">Direct Benefit Transfer</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Direct payments to Aadhaar-seeded bank accounts bypass intermediaries.</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white/5 backdrop-blur-xs border border-white/10 p-5 rounded-2xl"
            >
              <div className="w-10 h-10 rounded-xl bg-[#138808]/10 flex items-center justify-center mb-4 text-emerald-400">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-white font-bold text-sm mb-1">Paperless Upload</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Secure document uploads with real-time tracking of approvals.</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white/5 backdrop-blur-xs border border-white/10 p-5 rounded-2xl col-span-2"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Aadhaar Integrated</span>
                <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-sm">NPCI LINKED</span>
              </div>
              <h3 className="text-white font-bold text-sm mb-1.5">No Office Visits Needed</h3>
              <p className="text-xs text-slate-300 leading-relaxed">Apply, track reviews, respond to objections, and check your pending bank installments completely from home.</p>
            </motion.div>
          </div>

        </motion.div>
      </section>

      {/* Impact Indicators Counters Bar */}
      <section className="bg-white py-10 border-y border-gray-100 shadow-xs">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-2 lg:grid-cols-5 gap-6 text-center"
        >
          <div className="border-r border-gray-100 last:border-0 pr-4">
            <p className="text-2xl md:text-3xl font-extrabold text-blue-900">
              ₹{(stats.totalDisbursedAmount / 10000000).toFixed(1)} Cr+
            </p>
            <p className="text-gray-500 text-[10px] md:text-xs font-semibold uppercase tracking-wider mt-1">Beneficiary Disbursed</p>
          </div>
          <div className="border-r border-gray-100 last:border-0 pr-4">
            <p className="text-2xl md:text-3xl font-extrabold text-blue-900">
              {stats.totalRegisteredCitizens.toLocaleString()}+
            </p>
            <p className="text-gray-500 text-[10px] md:text-xs font-semibold uppercase tracking-wider mt-1">Registered Citizens</p>
          </div>
          <div className="border-r border-gray-100 last:border-0 pr-4">
            <p className="text-2xl md:text-3xl font-extrabold text-blue-900">
              {stats.totalSchemesActive}
            </p>
            <p className="text-gray-500 text-[10px] md:text-xs font-semibold uppercase tracking-wider mt-1">Live Subsidies</p>
          </div>
          <div className="border-r border-gray-100 last:border-0 pr-4">
            <p className="text-2xl md:text-3xl font-extrabold text-blue-900">
              {(stats.totalApplicationsReceived).toLocaleString()}
            </p>
            <p className="text-gray-500 text-[10px] md:text-xs font-semibold uppercase tracking-wider mt-1">Applications Processed</p>
          </div>
          <div className="col-span-2 lg:col-span-1 flex items-center justify-center lg:justify-start lg:pl-6">
            <div className="text-left">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-sm border border-emerald-100">
                100% DBT MAPPED
              </span>
              <p className="text-[10px] text-gray-400 mt-1.5 leading-none">Direct transfer via bank-Aadhaar map</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Category Icons Selector */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-14">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl font-bold text-slate-900">Explore Schemes by Category</h2>
          <p className="text-gray-500 text-xs mt-1.5">Select a category to see specialized subsidies, social aids, housing support, and educational grants.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, index) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              onClick={() => handleCategoryClick(cat.id)}
              className="flex flex-col items-center justify-center p-5 bg-white hover:bg-sky-50/50 border border-gray-200 hover:border-sky-300 rounded-2xl transition-all duration-300 group text-center cursor-pointer shadow-sm hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-full bg-slate-50 group-hover:bg-sky-100 text-slate-600 group-hover:text-sky-800 flex items-center justify-center mb-3 transition">
                {cat.icon}
              </div>
              <span className="text-xs font-semibold text-gray-800 group-hover:text-sky-900">{cat.label}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Featured Schemes Spotlight */}
      <section className="bg-slate-100/60 py-14 border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Spotlight Schemes</h2>
              <p className="text-gray-500 text-xs mt-0.5">Highly beneficial national welfare schemes accepting online files today.</p>
            </div>
            <Link 
              to="/schemes" 
              className="text-xs font-bold text-blue-800 hover:text-blue-900 flex items-center mt-2 sm:mt-0"
            >
              <span>View All Live Schemes ({schemes.length})</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schemes.slice(0, 3).map((scheme, index) => (
              <motion.div 
                key={scheme.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div>
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <span className="text-[10px] font-bold text-sky-800 uppercase tracking-wider bg-sky-50 border border-sky-100 px-2 py-0.5 rounded-sm">
                      {scheme.category.replace('_', ' ')}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">ID: {scheme.id}</span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-2 hover:text-blue-800 transition line-clamp-2">
                    <Link to={`/schemes/${scheme.id}`}>{scheme.title}</Link>
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-3 mb-4 leading-relaxed">
                    {scheme.description}
                  </p>
                </div>
                <div>
                  <div className="p-3 bg-slate-50 border border-gray-100 rounded-xl mb-4 text-xs">
                    <p className="text-slate-400 font-semibold mb-1">Financial Benefit:</p>
                    <p className="font-extrabold text-slate-800 text-sm">
                      {scheme.category === 'healthcare' ? 'Hospital Cover Up to ' : ''}
                      ₹{scheme.subsidyAmount.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link 
                      to={`/schemes/${scheme.id}`} 
                      className="flex-1 text-center text-[11px] font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 py-2 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                    >
                      Read Guide
                    </Link>
                    <Link 
                      to={`/schemes/${scheme.id}/apply`} 
                      className="flex-1 text-center text-[11px] font-bold text-white bg-blue-800 hover:bg-blue-900 py-2 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                    >
                      Apply Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick eligibility check section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
        <div className="bg-[#0f172a] rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent"></div>
          <div className="max-w-2xl relative z-10 space-y-4">
            <h2 className="text-xl lg:text-3xl font-extrabold tracking-tight">Need help checking which subsidy fits your profile?</h2>
            <p className="text-xs lg:text-sm text-slate-300 leading-relaxed">
              Create an account with your basic Aadhaar details to instantly match your regional state, verified category, occupation, and family income bracket against all live subsidies. No manual paperwork required.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/register" className="bg-[#138808] hover:bg-emerald-600 text-xs font-bold text-white px-5 py-3 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                Register with Aadhaar KYC
              </Link>
              <Link to="/schemes" className="border border-slate-700 hover:border-slate-500 hover:bg-slate-800 text-xs font-semibold text-slate-300 px-5 py-3 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                Browse Schemes
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
