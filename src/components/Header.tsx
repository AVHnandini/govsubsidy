import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Bell, User, Search, Globe, ChevronDown, CheckCircle2, ShieldCheck, Landmark, Settings, LogOut, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserRole } from '../types';

interface HeaderProps {
  onToggleSidebar?: () => void;
  sidebarOpen?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar, sidebarOpen }) => {
  const { currentRole, setCurrentRole, notifications, citizenProfile } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const roleLabels: Record<UserRole, { label: string; bg: string; text: string; icon: React.ReactNode }> = {
    citizen: { 
      label: 'Citizen Mode', 
      bg: 'bg-purple-50 border-purple-200 text-purple-800', 
      text: 'text-purple-700',
      icon: <User className="w-4 h-4 mr-1 text-purple-600" /> 
    },
    verifier: { 
      label: 'Verification Officer', 
      bg: 'bg-purple-100 border-purple-300 text-purple-800', 
      text: 'text-purple-700',
      icon: <ShieldCheck className="w-4 h-4 mr-1 text-purple-600" /> 
    },
    district_officer: { 
      label: 'District Officer', 
      bg: 'bg-purple-200 border-purple-400 text-purple-900', 
      text: 'text-purple-800',
      icon: <Landmark className="w-4 h-4 mr-1 text-purple-700" /> 
    },
    admin: { 
      label: 'Administrator', 
      bg: 'bg-purple-300 border-purple-500 text-purple-900', 
      text: 'text-purple-800',
      icon: <Settings className="w-4 h-4 mr-1 text-purple-700" /> 
    }
  };

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    setShowProfileDropdown(false);
    
    // Redirect to matching dashboard
    if (role === 'citizen') navigate('/citizen/dashboard');
    else if (role === 'verifier') navigate('/verification/dashboard');
    else if (role === 'district_officer') navigate('/district/dashboard');
    else if (role === 'admin') navigate('/admin/dashboard');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-xs border-b border-gray-200">
      {/* Tricolor top strip */}
      <div className="w-full h-1.5 flex">
        <div className="w-1/3 bg-[#FF9933]"></div>
        <div className="w-1/3 bg-white"></div>
        <div className="w-1/3 bg-[#138808]"></div>
      </div>

      {/* Top tiny info bar */}
      <div className="bg-[#0f172a] text-gray-300 text-xs py-1.5 px-4 hidden md:flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <span className="inline-block w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse shadow-[0_0_8px_rgba(168,85,247,0.8)]"></span>
            <span>National Single Window Portal</span>
          </span>
          <span className="text-slate-400">|</span>
          <span>Government of India</span>
        </div>
        <div className="flex items-center space-x-4 text-white">
          <button className="hover:text-gray-200 transition flex items-center space-x-1">
            <Globe className="w-3.5 h-3.5" />
            <span>English</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          <span className="text-gray-500 opacity-50">|</span>
          <span className="font-mono text-[11px] text-white font-extrabold tracking-widest drop-shadow-sm">UTC Time: 2026-07-05 22:20</span>
        </div>
      </div>

      {/* Main Brand Header */}
      <div className="px-4 lg:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center space-x-3.5">
          {/* Menu button for small screens */}
          {onToggleSidebar && (
            <button 
              onClick={onToggleSidebar}
              className="p-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 focus:outline-hidden md:hidden"
              aria-label="Toggle menu"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          )}

          {/* National Emblem SVG Representation */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-12 flex flex-col justify-between items-center p-1 bg-sky-50 border border-sky-100 rounded-sm">
              <svg viewBox="0 0 100 120" className="w-full h-full fill-sky-800">
                {/* Simplified elegant Ashoka Pillar Capital outline */}
                <path d="M 50 10 C 60 10 65 20 65 30 C 65 35 60 40 50 45 C 40 40 35 35 35 30 C 35 20 40 10 50 10 Z" />
                <rect x="42" y="45" width="16" height="25" rx="2" />
                <circle cx="50" cy="80" r="12" fill="none" stroke="currentColor" strokeWidth="6" />
                <path d="M 50 68 L 50 92 M 38 80 L 62 80 M 41 71 L 59 89 M 41 89 L 59 71" stroke="currentColor" strokeWidth="2" />
                <rect x="25" y="98" width="50" height="8" rx="1" />
              </svg>
            </div>
            <div>
              <div className="flex items-baseline space-x-1">
                <span className="text-lg font-bold text-slate-900 tracking-tight">GovGrant</span>
                <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded-sm">DBT Portal</span>
              </div>
              <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider leading-none">Government Scheme Disbursement Portal</p>
            </div>
          </Link>
        </div>

        {/* Dynamic Sandbox Role Quick-Switcher in Header */}
        <div className="hidden lg:flex items-center bg-gray-50 border border-gray-200 rounded-lg p-1 space-x-1">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider px-2.5">Portal Sandbox:</span>
          {(['citizen', 'verifier', 'district_officer', 'admin'] as UserRole[]).map((role) => {
            const isActive = currentRole === role;
            const activeBg = 'bg-purple-600 text-white shadow-md';
            return (
              <motion.button
                key={role}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleRoleChange(role)}
                className={`text-xs px-3 py-1.5 rounded-md font-medium capitalize transition-all ${
                  isActive
                    ? activeBg
                    : 'text-gray-600 hover:text-slate-900 hover:bg-gray-100'
                }`}
              >
                {role.replace('_', ' ')}
              </motion.button>
            );
          })}
        </div>

        {/* Action icons */}
        <div className="flex items-center space-x-3">
          {/* Notifications Trigger */}
          <div className="relative">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfileDropdown(false);
              }}
              className="p-2 text-gray-600 hover:text-purple-800 hover:bg-purple-50 rounded-full transition relative focus:outline-hidden"
              id="header_notification_btn"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-600 text-white rounded-full flex items-center justify-center text-[10px] font-bold">
                  {unreadCount}
                </span>
              )}
            </motion.button>

            {/* Notification Dropdown Box */}
            <AnimatePresence>
              {showNotifications && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-3.5 w-80 md:w-96 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden"
                >
                  <div className="px-4 py-3 bg-slate-900 text-white flex justify-between items-center">
                    <span className="font-semibold text-sm">Notifications ({unreadCount} new)</span>
                    <button 
                      onClick={() => navigate('/notifications')} 
                      className="text-xs text-purple-400 hover:text-purple-300 transition underline"
                    >
                      View All
                    </button>
                  </div>
                  <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-gray-400 text-sm">No new notifications</div>
                    ) : (
                      notifications.slice(0, 4).map((not) => (
                        <div 
                          key={not.id} 
                          className={`p-3.5 text-xs transition hover:bg-slate-50 ${!not.isRead ? 'bg-purple-50/50' : ''}`}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-semibold text-gray-900">{not.title}</span>
                            <span className="text-[10px] text-gray-400">{not.timestamp}</span>
                          </div>
                          <p className="text-gray-600 line-clamp-2 leading-relaxed">{not.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="p-2.5 bg-gray-50 border-t border-gray-100 text-center">
                    <button 
                      onClick={() => {
                        setShowNotifications(false);
                        navigate('/notifications');
                      }}
                      className="text-xs font-semibold text-purple-800 hover:text-purple-900"
                    >
                      Manage Notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile Info and Dropdown */}
          <div className="relative">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setShowProfileDropdown(!showProfileDropdown);
                setShowNotifications(false);
              }}
              className="flex items-center space-x-2 p-1.5 hover:bg-slate-50 border border-gray-100 rounded-lg transition text-left focus:outline-hidden"
              id="header_profile_btn"
            >
              <div className="w-8 h-8 rounded-md bg-purple-800 text-white flex items-center justify-center font-bold text-sm">
                {currentRole === 'citizen' ? citizenProfile.name.split(' ')[0][0] : 'O'}
              </div>
              <div className="hidden md:block leading-none">
                <p className="text-xs font-semibold text-gray-800">
                  {currentRole === 'citizen' ? citizenProfile.name : 'Officer Portal'}
                </p>
                <p className="text-[9px] text-gray-500 font-medium capitalize mt-0.5">
                  {currentRole.replace('_', ' ')}
                </p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500 hidden md:block" />
            </motion.button>

            {/* Profile Dropdown Box */}
            <AnimatePresence>
              {showProfileDropdown && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2.5 w-60 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden"
                >
                  <div className="p-4 bg-slate-50 border-b border-gray-100">
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Signed In As</p>
                    <p className="font-semibold text-sm text-slate-900 truncate">{currentRole === 'citizen' ? citizenProfile.email : 'officer.dbt@gov.in'}</p>
                    <div className={`mt-2 inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-semibold ${roleLabels[currentRole].bg}`}>
                      {roleLabels[currentRole].icon}
                      {roleLabels[currentRole].label}
                    </div>
                  </div>

                  <div className="p-1 divide-y divide-gray-100 text-sm">
                    {/* Role switcher for mobile/dropdown */}
                    <div className="p-2 lg:hidden">
                      <p className="text-[10px] font-bold text-gray-400 uppercase mb-1.5 px-2">Switch Sandbox Role</p>
                      <div className="grid grid-cols-1 gap-1">
                        {(['citizen', 'verifier', 'district_officer', 'admin'] as UserRole[]).map((role) => {
                          const isActive = currentRole === role;
                          const activeBg = 'bg-purple-600 text-white shadow-sm';
                          return (
                            <button
                              key={role}
                              onClick={() => handleRoleChange(role)}
                              className={`text-xs text-left px-2 py-1.5 rounded-md font-medium capitalize flex items-center transition-all ${
                                isActive ? activeBg : 'hover:bg-gray-50 text-gray-600'
                              }`}
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-current mr-2"></span>
                              {role.replace('_', ' ')}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="py-1">
                      {currentRole === 'citizen' && (
                        <button 
                          onClick={() => { setShowProfileDropdown(false); navigate('/profile'); }}
                          className="w-full text-left px-4 py-2 text-gray-700 hover:bg-slate-50 transition text-xs flex items-center"
                        >
                          <User className="w-4 h-4 mr-2.5 text-gray-400" />
                          My Profile
                        </button>
                      )}
                      <button 
                        onClick={() => { setShowProfileDropdown(false); navigate('/notifications'); }}
                        className="w-full text-left px-4 py-2 text-gray-700 hover:bg-slate-50 transition text-xs flex items-center"
                      >
                        <Bell className="w-4 h-4 mr-2.5 text-gray-400" />
                        Notifications
                      </button>
                    </div>

                    <div className="py-1">
                      <button 
                        onClick={() => { setShowProfileDropdown(false); navigate('/login'); }}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition text-xs flex items-center font-medium"
                      >
                        <LogOut className="w-4 h-4 mr-2.5 text-red-500" />
                        Log Out / Change Login
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};
