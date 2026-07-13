import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Search, Compass, Sprout, GraduationCap, Sun, Home, HeartPulse, ShieldAlert, ArrowRight, BookOpen, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { DashboardLayout } from '../components/DashboardLayout';

export const SchemeListingPage: React.FC = () => {
  const { schemes } = useApp();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMinistry, setSelectedMinistry] = useState<string>('all');

  // Load query params on mount
  useEffect(() => {
    const q = searchParams.get('search');
    const cat = searchParams.get('category');
    if (q) setSearchQuery(q);
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const categories = [
    { id: 'all', label: 'All Schemes', icon: <Compass className="w-4 h-4" /> },
    { id: 'agriculture', label: 'Agriculture', icon: <Sprout className="w-4 h-4" /> },
    { id: 'education', label: 'Education', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'energy', label: 'Green Energy', icon: <Sun className="w-4 h-4" /> },
    { id: 'housing', label: 'Housing', icon: <Home className="w-4 h-4" /> },
    { id: 'healthcare', label: 'Healthcare & Insurance', icon: <HeartPulse className="w-4 h-4" /> },
  ];

  const ministries = [
    'all',
    'Ministry of Agriculture and Farmers Welfare',
    'Ministry of New and Renewable Energy',
    'Ministry of Education',
    'Ministry of Rural Development',
    'Ministry of Health and Family Welfare'
  ];

  // Filtering logic
  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = 
      scheme.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || scheme.category === selectedCategory;
    const matchesMinistry = selectedMinistry === 'all' || scheme.ministry === selectedMinistry;

    return matchesSearch && matchesCategory && matchesMinistry;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6" id="scheme_listing_page_root">
        {/* Page title header */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">National Welfare Schemes Catalogue</h1>
            <p className="text-xs text-gray-500 mt-1">Discover subsidies, cash supports, grants, and social aids provided by the Central & State Governments.</p>
          </div>
          <div className="text-right text-xs font-semibold bg-purple-50 text-purple-800 border border-purple-100 px-3.5 py-1.5 rounded-lg">
            Active Central Schemes: {schemes.length} Live
          </div>
        </div>

        {/* Filter Toolbar & Search */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Panel Sidebar Filters */}
          <div className="lg:col-span-3 bg-white p-5 rounded-2xl border border-gray-100 space-y-6 h-fit">
            <div className="flex items-center space-x-2 pb-3 border-b border-gray-100 text-slate-800 font-bold text-xs uppercase tracking-wider">
              <SlidersHorizontal className="w-4 h-4 text-purple-800" />
              <span>Filter Panel</span>
            </div>

            {/* Categories list */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Category</label>
              <div className="flex flex-col gap-1">
                {categories.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`text-left text-xs px-3 py-2.5 rounded-lg font-semibold transition flex items-center space-x-2.5 cursor-pointer ${
                        active 
                          ? 'bg-purple-800 text-white' 
                          : 'text-gray-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {cat.icon}
                      <span className="truncate">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ministry Select */}
            <div className="space-y-2 pt-2 border-t border-gray-100">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Administering Ministry</label>
              <select
                value={selectedMinistry}
                onChange={(e) => setSelectedMinistry(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 hover:bg-gray-100 rounded-lg text-xs font-semibold focus:outline-hidden"
              >
                {ministries.map((min) => (
                  <option key={min} value={min} className="capitalize">
                    {min === 'all' ? 'All Ministries' : min}
                  </option>
                ))}
              </select>
            </div>

            {/* Advisory security box */}
            <div className="p-3 bg-slate-50 border border-gray-100 rounded-xl">
              <div className="flex items-center space-x-1.5 text-slate-700 font-bold text-[10px] uppercase mb-1">
                <ShieldAlert className="w-3.5 h-3.5 text-sky-800" />
                <span>Eligibility Tip</span>
              </div>
              <p className="text-[10px] text-gray-500 leading-relaxed">
                Some grants restrict eligibility to specific household incomes or categories (OBC/SC/ST). Check your profile setup to auto-highlight eligibility parameters.
              </p>
            </div>
          </div>

          {/* Right Panel Main schemes list */}
          <div className="lg:col-span-9 space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search schemes by title, department, ID, benefits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 hover:border-gray-300 rounded-2xl text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-purple-800 focus:bg-white"
              />
            </div>

            {/* Schemes Grid */}
            {filteredSchemes.length === 0 ? (
              <div className="bg-white text-center py-16 px-6 border border-gray-200 rounded-2xl">
                <Compass className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-slate-800 font-bold text-sm">No Matching Schemes Found</h3>
                <p className="text-gray-400 text-xs mt-1">Try relaxing your search terms or checking different categories.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredSchemes.map((scheme) => (
                  <div
                    key={scheme.id}
                    className="bg-white border border-gray-200 hover:border-purple-300 rounded-2xl p-5 flex flex-col justify-between transition group hover:shadow-xs"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-4 mb-3.5">
                        <span className="text-[10px] font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded-sm border border-purple-100 uppercase tracking-wider">
                          {scheme.category.replace('_', ' ')}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono">Ref ID: {scheme.id}</span>
                      </div>
                      
                      <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-purple-800 transition line-clamp-2">
                        {scheme.title}
                      </h3>
                      
                      <p className="text-[10px] text-gray-400 font-semibold mt-1 truncate">{scheme.ministry}</p>
                      
                      <p className="text-xs text-gray-500 mt-2.5 line-clamp-3 leading-relaxed">
                        {scheme.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-gray-100">
                      <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl mb-4 text-xs">
                        <div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">DBT Grant Amount</p>
                          <p className="font-extrabold text-slate-800 text-sm mt-0.5">
                            ₹{scheme.subsidyAmount.toLocaleString('en-IN')}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Installments</p>
                          <p className="font-extrabold text-slate-800 text-sm mt-0.5">
                            {scheme.installmentCount} {scheme.installmentCount === 1 ? 'Transfer' : 'Stages'}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Link
                          to={`/schemes/${scheme.id}`}
                          className="flex-1 text-center text-[11px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 py-2.5 rounded-lg transition"
                        >
                          Details & Criteria
                        </Link>
                        <Link
                          to={`/schemes/${scheme.id}/apply`}
                          className="flex-1 text-center text-[11px] font-bold text-white bg-purple-800 hover:bg-purple-900 py-2.5 rounded-lg transition flex items-center justify-center space-x-1"
                        >
                          <span>Apply</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};
