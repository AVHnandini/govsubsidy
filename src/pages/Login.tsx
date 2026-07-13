import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { ArrowRight, Lock, Key, AlertCircle, User } from 'lucide-react';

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
    
    setCurrentRole(selectedRole);

    if (selectedRole === 'citizen') navigate('/citizen/dashboard');
    else if (selectedRole === 'verifier') navigate('/verification/dashboard');
    else if (selectedRole === 'district_officer') navigate('/district/dashboard');
    else if (selectedRole === 'admin') navigate('/admin/dashboard');
  };

  const rolesConfig: Record<UserRole, string> = {
    citizen: 'Citizen',
    verifier: 'Verifier',
    district_officer: 'District Officer',
    admin: 'Administrator'
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 bg-white font-sans selection:bg-black selection:text-white" id="login_page_root">
      <div className="w-full max-w-[380px]">
        {/* Logo and Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <Link to="/" className="inline-flex items-center justify-center w-12 h-12 bg-black text-white rounded-xl mb-6 hover:scale-105 transition-transform duration-200">
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </Link>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">GovGrant</h1>
          <p className="text-[14px] text-gray-500 mt-2">Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {(['citizen', 'verifier', 'district_officer', 'admin'] as UserRole[]).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleRoleSelect(role)}
                  className={`px-3 py-2.5 text-[13px] font-medium rounded-lg border transition-colors duration-200 ${
                    selectedRole === role 
                      ? 'border-black bg-black text-white shadow-sm' 
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {rolesConfig[role]}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-lg flex items-start space-x-2 text-[13px] text-red-600">
              <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-[13px] font-medium text-gray-700">Reference ID / Aadhaar</label>
              <input 
                type="text" 
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-lg text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-shadow duration-200"
                placeholder="Enter your ID"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[13px] font-medium text-gray-700">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-lg text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-shadow duration-200"
                placeholder="Enter password"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-2.5 px-4 bg-black hover:bg-gray-900 text-white text-[14px] font-medium rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4 opacity-70" />
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-[12px] text-gray-400">
            Protected by modern encryption standards.
          </p>
        </div>
      </div>
    </div>
  );
};
