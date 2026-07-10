import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Home, 
  Search, 
  FileText, 
  TrendingUp, 
  User, 
  Bell, 
  ShieldCheck, 
  CheckSquare, 
  PlusCircle, 
  LineChart, 
  UserSquare2,
  Lock,
  Compass,
  DollarSign
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { currentRole, setCurrentRole } = useApp();
  const navigate = useNavigate();

  const handleRoleReset = (role: UserRole) => {
    setCurrentRole(role);
    onClose();
    if (role === 'citizen') navigate('/citizen/dashboard');
    else if (role === 'verifier') navigate('/verification/dashboard');
    else if (role === 'district_officer') navigate('/district/dashboard');
    else if (role === 'admin') navigate('/admin/dashboard');
  };

  // Define links based on active sandbox role
  const citizenLinks = [
    { to: '/citizen/dashboard', label: 'Citizen Home', icon: <Home className="w-4 h-4" /> },
    { to: '/schemes', label: 'Explore Schemes', icon: <Compass className="w-4 h-4" /> },
    { to: '/citizen/tracking', label: 'Track Applications', icon: <FileText className="w-4 h-4" /> },
    { to: '/citizen/installments', label: 'Track Installments', icon: <DollarSign className="w-4 h-4" /> },
    { to: '/profile', label: 'My Profile', icon: <User className="w-4 h-4" /> },
    { to: '/notifications', label: 'Inbox & Alerts', icon: <Bell className="w-4 h-4" /> },
  ];

  const verifierLinks = [
    { to: '/verification/dashboard', label: 'Review Queue', icon: <ShieldCheck className="w-4 h-4" /> },
    { to: '/schemes', label: 'View Schemes', icon: <Compass className="w-4 h-4" /> },
    { to: '/notifications', label: 'System Alerts', icon: <Bell className="w-4 h-4" /> },
  ];

  const districtLinks = [
    { to: '/district/dashboard', label: 'Sanctioning Dashboard', icon: <CheckSquare className="w-4 h-4" /> },
    { to: '/schemes', label: 'View Schemes', icon: <Compass className="w-4 h-4" /> },
    { to: '/notifications', label: 'System Alerts', icon: <Bell className="w-4 h-4" /> },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Admin Analytics', icon: <LineChart className="w-4 h-4" /> },
    { to: '/schemes', label: 'Manage Schemes', icon: <PlusCircle className="w-4 h-4" /> },
    { to: '/notifications', label: 'System Logs', icon: <Bell className="w-4 h-4" /> },
  ];

  const getLinks = () => {
    switch (currentRole) {
      case 'verifier': return verifierLinks;
      case 'district_officer': return districtLinks;
      case 'admin': return adminLinks;
      case 'citizen':
      default:
        return citizenLinks;
    }
  };

  const getRoleBadge = () => {
    switch (currentRole) {
      case 'verifier': return { label: 'Verifier Mode', color: 'bg-blue-800 text-blue-100' };
      case 'district_officer': return { label: 'Sanction Officer', color: 'bg-blue-800 text-blue-100' };
      case 'admin': return { label: 'Admin Root', color: 'bg-blue-800 text-blue-100' };
      case 'citizen':
      default:
        return { label: 'Citizen Account', color: 'bg-purple-800 text-purple-100' };
    }
  };

  const links = getLinks();
  const badge = getRoleBadge();
  const isCitizen = currentRole === 'citizen';
  const sidebarBg = isCitizen ? 'bg-indigo-950' : 'bg-slate-900';
  const activeBg = isCitizen ? 'bg-purple-600' : 'bg-blue-600';

  return (
    <>
      {/* Mobile background overlay */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-900/60 backdrop-blur-xs md:hidden"
        ></div>
      )}

      <aside className={`
        fixed top-[108px] bottom-0 left-0 z-35 w-64 ${sidebarBg} text-slate-300 border-r border-slate-800/50 flex flex-col justify-between transition-all duration-300 ease-in-out md:sticky md:top-[108px] md:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="py-6 px-4 flex-1 overflow-y-auto">
          {/* User role visualization inside sidebar */}
          <div className="mb-6 bg-black/20 p-4 rounded-xl border border-white/5">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Active View Profile</p>
            <p className="font-semibold text-slate-200 text-xs truncate">
              {isCitizen ? 'Rajesh Kumar Sharma' : 'Govt Operations'}
            </p>
            <span className={`inline-block mt-2 text-[10px] px-2 py-0.5 rounded font-bold uppercase ${badge.color}`}>
              {badge.label}
            </span>
          </div>

          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2.5 px-3">Navigation</p>
          <nav className="space-y-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={onClose}
                className={({ isActive }) => `
                  flex items-center space-x-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all duration-300
                  ${isActive 
                    ? `${activeBg} text-white shadow-md font-semibold` 
                    : 'text-slate-400 hover:text-white hover:bg-white/10'}
                `}
              >
                {link.icon}
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Footer Area with security tags */}
        <div className="p-4 border-t border-white/5 bg-black/10 text-[10px] text-slate-400">
          <div className="flex items-center justify-between mb-2">
            <span>Security Status</span>
            <span className="flex items-center text-emerald-400 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse"></span>
              SECURE
            </span>
          </div>
          <div className="p-2 bg-black/20 border border-white/5 rounded-md text-slate-400">
            All database operations are sandbox mocked inside local state storage.
          </div>
        </div>
      </aside>
    </>
  );
};
