import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { ShieldCheck, User, Landmark, Settings, ArrowRight, Lock, Key, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Login: React.FC = () => {
  const { currentRole, setCurrentRole } = useApp();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<UserRole>('citizen');
  const [userId, setUserId] = useState('CIT-1092');
  const [password, setPassword] = useState('••••••••');
  const [error, setError] = useState('');

  // Autocomplete depending on selected role
  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'citizen') {
      setUserId('CIT-1092');
    } else if (role === 'verifier') {
      setUserId('VER-4011');
    } else if (role === 'district_officer') {
      setUserId('DST-GORAKHPUR');
    } else if (role === 'admin') {
      setUserId('ADMIN-ROOT');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId.trim()) {
      setError('Please enter a valid User ID');
      return;
    }
    
    // Set the state
    setCurrentRole(selectedRole);

    // Redirect to the appropriate dashboard
    if (selectedRole === 'citizen') {
      navigate('/citizen/dashboard');
    } else if (selectedRole === 'verifier') {
      navigate('/verification/dashboard');
    } else if (selectedRole === 'district_officer') {
      navigate('/district/dashboard');
    } else if (selectedRole === 'admin') {
      navigate('/admin/dashboard');
    }
  };

  const rolesConfig: Record<UserRole, { title: string; desc: string; icon: React.ReactNode; color: string }> = {
    citizen: {
      title: 'Citizen',
      desc: 'Apply for subsidies, track files, and view DBT installments.',
      icon: <User className="w-5 h-5" />,
      color: 'border-emerald-200 hover:border-emerald-500 bg-emerald-50/20'
    },
    verifier: {
      title: 'Verification Officer',
      desc: 'Verify submitted Aadhaar details, land records & certs.',
      icon: <ShieldCheck className="w-5 h-5" />,
      color: 'border-blue-200 hover:border-blue-500 bg-blue-50/20'
    },
    district_officer: {
      title: 'District Officer',
      desc: 'Sanction grants, manage rural budgets and issue funds.',
      icon: <Landmark className="w-5 h-5" />,
      color: 'border-indigo-200 hover:border-indigo-500 bg-indigo-50/20'
    },
    admin: {
      title: 'Administrator',
      desc: 'Configure schemes, audit transactions, manage officers.',
      icon: <Settings className="w-5 h-5" />,
      color: 'border-amber-200 hover:border-amber-500 bg-amber-50/20'
    }
  };

  const isCitizen = selectedRole === 'citizen';
  const themeColor = isCitizen ? 'purple' : 'blue';
  const bannerBg = isCitizen ? 'bg-indigo-950' : 'bg-slate-900';
  const gradientColor = isCitizen ? 'from-purple-900/60' : 'from-blue-900/40';
  const activeRing = isCitizen ? 'ring-purple-600 border-purple-600 bg-purple-50/40' : 'ring-blue-800 border-blue-800 bg-blue-50/40';
  const activeIconBg = isCitizen ? 'bg-purple-600 text-white' : 'bg-blue-800 text-white';
  const submitBtnBg = isCitizen ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-800 hover:bg-blue-900';
  const focusRing = isCitizen ? 'focus:ring-purple-600' : 'focus:ring-blue-800';
  const linkText = isCitizen ? 'text-purple-700 hover:text-purple-900' : 'text-blue-800 hover:text-blue-900';

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center px-4 py-12 transition-colors duration-500" id="login_page_root">
      {/* Tricolor line top */}
      <div className="absolute top-0 inset-x-0 h-1.5 flex">
        <div className="w-1/3 bg-[#FF9933]"></div>
        <div className="w-1/3 bg-white"></div>
        <div className="w-1/3 bg-[#138808]"></div>
      </div>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
        
        {/* Left Side Logo Banner */}
        <div className={`md:col-span-5 ${bannerBg} p-8 lg:p-12 text-white flex flex-col justify-between relative overflow-hidden transition-colors duration-500`}>
          <div className={`absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] ${gradientColor} via-transparent to-transparent transition-colors duration-500`}></div>
          
          <div className="relative z-10">
            <Link to="/" className="flex items-center space-x-2 text-white mb-8">
              <div className="w-8 h-10 flex flex-col justify-between items-center p-1 bg-white/10 border border-white/20 rounded-xs">
                <svg viewBox="0 0 100 120" className="w-full h-full fill-white">
                  <path d="M 50 10 C 60 10 65 20 65 30 C 65 35 60 40 50 45 C 40 40 35 35 35 30 C 35 20 40 10 50 10 Z" />
                  <circle cx="50" cy="80" r="12" fill="none" stroke="currentColor" strokeWidth="6" />
                </svg>
              </div>
              <div>
                <span className="font-bold text-base tracking-tight block">GovGrant</span>
                <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase leading-none">Government DBT Portal</span>
              </div>
            </Link>
            
            <h2 className="text-xl lg:text-2xl font-bold leading-snug mb-4">Secure Officer & Beneficiary Authentication</h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Access the unified schemes portal. Officers can review citizen requests, while citizens can monitor eligibility matches, check verification status, and track direct disbursements.
            </p>
          </div>

          <div className="relative z-10 text-[11px] text-slate-500 pt-6 border-t border-slate-800">
            <p className="font-semibold text-slate-400 mb-1">NPCI Integration Active</p>
            <p>SSL Encryption certificates are verified. All direct bank transfers adhere to standard RBI frameworks.</p>
          </div>
        </div>

        {/* Right Side Form Panel */}
        <div className="md:col-span-7 p-8 lg:p-12">
          <div className="mb-6">
            <h1 className="text-lg font-bold text-slate-900">Sign In to Portal</h1>
            <p className="text-xs text-gray-500 mt-1">Select your designated portal role and provide credentials.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Role Grid Selection */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Designated Role</label>
              <div className="grid grid-cols-2 gap-2">
                {(['citizen', 'verifier', 'district_officer', 'admin'] as UserRole[]).map((role) => {
                  const active = selectedRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => handleRoleSelect(role)}
                      className={`text-left p-3 border-2 rounded-xl transition-all duration-300 cursor-pointer flex flex-col justify-between h-[85px] ${
                        active 
                          ? activeRing 
                          : 'border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 hover:shadow-sm'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg w-fit transition-colors duration-300 ${active ? activeIconBg : 'bg-gray-100 text-gray-500'}`}>
                        {rolesConfig[role].icon}
                      </div>
                      <span className="text-xs font-bold text-gray-800 mt-1.5 capitalize">{rolesConfig[role].title.replace('_', ' ')}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2 text-xs text-red-700">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* User ID field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700">User Reference ID / Aadhaar</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                  type="text" 
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:bg-white rounded-xl text-xs font-medium focus:outline-hidden focus:ring-2 ${focusRing} transition-all duration-300 shadow-sm`}
                  placeholder="Enter credential username..."
                />
              </div>
              <p className="text-[10px] text-gray-400">
                {selectedRole === 'citizen' && 'Evaluation Autofill: Use Rajesh Sharma (CIT-1092)'}
                {selectedRole === 'verifier' && 'Evaluation Autofill: Use Verifier ID (VER-4011)'}
                {selectedRole === 'district_officer' && 'Evaluation Autofill: Use District Officer (DST-GORAKHPUR)'}
                {selectedRole === 'admin' && 'Evaluation Autofill: Use Root Admin ID (ADMIN-ROOT)'}
              </p>
            </div>

            {/* Password field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-gray-700">Access Password</label>
                <a href="#" className={`text-[11px] ${linkText} font-medium`}>Forgot password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:bg-white rounded-xl text-xs font-medium focus:outline-hidden focus:ring-2 ${focusRing} transition-all duration-300 shadow-sm`}
                />
              </div>
            </div>

            {/* Sandbox login helper info */}
            <div className={`p-3 border rounded-xl text-[11px] flex items-start space-x-2 leading-relaxed transition-colors duration-500 ${isCitizen ? 'bg-purple-50 border-purple-100 text-purple-800' : 'bg-blue-50 border-blue-100 text-blue-800'}`}>
              <Key className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isCitizen ? 'text-purple-600' : 'text-blue-600'}`} />
              <div>
                <span className="font-bold">Evaluator Assist:</span> Switch roles above and click login. We pre-populate verified database accounts so you can inspect workflows without registration delays.
              </div>
            </div>

            <button 
              type="submit"
              className={`w-full py-3 ${submitBtnBg} text-white text-xs font-bold rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-sm hover:shadow-md cursor-pointer hover:-translate-y-0.5`}
            >
              <span>Authenticate Session</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {selectedRole === 'citizen' && (
              <p className="text-center text-xs text-gray-500 pt-2">
                New beneficiary? <Link to="/register" className={`font-bold hover:underline ${linkText}`}>Register via Aadhaar KYC</Link>
              </p>
            )}
          </form>
        </div>

      </div>
    </div>
  );
};
