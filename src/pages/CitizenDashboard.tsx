import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  PlusCircle, 
  TrendingUp, 
  FileText, 
  DollarSign, 
  Compass, 
  ShieldCheck, 
  Landmark, 
  ChevronRight,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { DashboardLayout } from '../components/DashboardLayout';

export const CitizenDashboard: React.FC = () => {
  const { citizenProfile, schemes, applications, installments } = useApp();
  const navigate = useNavigate();

  // Filter applications belonging to this citizen
  const citizenApps = applications.filter(app => app.citizenId === citizenProfile.id);

  // Totals calculations
  const totalApplied = citizenApps.length;
  const pendingApps = citizenApps.filter(a => ['submitted', 'documents_verified'].includes(a.status)).length;
  
  // Disbursed amount specific to this user's installments
  const userInstallments = installments.filter(inst => {
    const matchingApp = citizenApps.find(a => a.id === inst.applicationId);
    return !!matchingApp;
  });
  
  const totalDisbursed = userInstallments
    .filter(inst => inst.status === 'disbursed')
    .reduce((sum, inst) => sum + inst.amount, 0);

  const statusColors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-800 border-gray-200',
    submitted: 'bg-blue-50 text-blue-800 border-blue-200',
    documents_verified: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    rejected_by_verifier: 'bg-rose-50 text-rose-800 border-rose-200',
    approved_by_district: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    rejected_by_district: 'bg-rose-50 text-rose-800 border-rose-200',
    disbursing: 'bg-emerald-50 text-emerald-800 border-emerald-200 animate-pulse',
    completed: 'bg-teal-50 text-teal-800 border-teal-200'
  };

  const statusLabels: Record<string, string> = {
    draft: 'Draft',
    submitted: 'Submitted (Review Queue)',
    documents_verified: 'Documents Verified (Forwarded)',
    rejected_by_verifier: 'Rejected by Verifier',
    approved_by_district: 'Sanction Approved',
    rejected_by_district: 'Sanction Denied',
    disbursing: 'Active Disbursements (DBT)',
    completed: 'Disbursements Completed'
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6" id="citizen_dashboard_root">
        
        {/* Upper Greeting Banner */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-xl font-extrabold text-slate-900">Welcome back, {citizenProfile.name}</h1>
            <p className="text-xs text-gray-500">Beneficiary Reference: <span className="font-semibold text-slate-800">{citizenProfile.id}</span> | Aadhaar Verified ✅</p>
          </div>
          <div className="flex gap-2">
            <Link 
              to="/schemes"
              className="bg-blue-800 hover:bg-blue-900 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-xs transition flex items-center space-x-1"
            >
              <Compass className="w-4.5 h-4.5 mr-1" />
              <span>Explore Schemes</span>
            </Link>
          </div>
        </div>

        {/* Dashboard Metrics Panel */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          <motion.div variants={itemVariants} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Total Applied Schemes</p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{totalApplied} Schemes</h3>
              <p className="text-[10px] text-gray-400 mt-1">Successfully registered submissions</p>
            </div>
            <div className="w-11 h-11 bg-purple-50 text-purple-700 rounded-xl flex items-center justify-center">
              <FileText className="w-5.5 h-5.5" />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Awaiting Sanctions</p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{pendingApps} Pending</h3>
              <p className="text-[10px] text-gray-400 mt-1">Under verification by officers</p>
            </div>
            <div className="w-11 h-11 bg-amber-50 text-amber-800 rounded-xl flex items-center justify-center">
              <Clock className="w-5.5 h-5.5" />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Total DBT Funds Transferred</p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">₹{totalDisbursed.toLocaleString('en-IN')}</h3>
              <p className="text-[10px] text-emerald-600 font-semibold mt-1">Credited directly to bank</p>
            </div>
            <div className="w-11 h-11 bg-emerald-50 text-emerald-800 rounded-xl flex items-center justify-center">
              <DollarSign className="w-5.5 h-5.5" />
            </div>
          </motion.div>
        </motion.div>

        {/* Middle layout: Active Applications Tracker + Bank Status */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Recent application lists on left panel */}
          <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">My Registered Applications</h2>
              <Link to="/citizen/tracking" className="text-xs text-purple-700 font-bold hover:underline">View All</Link>
            </div>

            {citizenApps.length === 0 ? (
              <div className="text-center py-12">
                <Compass className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="text-gray-500 text-xs">You have not submitted any scheme applications yet.</p>
                <Link to="/schemes" className="inline-block mt-3 bg-purple-50 text-purple-700 px-4 py-2 rounded-lg text-xs font-bold hover:bg-purple-100 transition">
                  Browse Schemes Catalogue
                </Link>
              </div>
            ) : (
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="divide-y divide-gray-100"
              >
                {citizenApps.map((app) => (
                  <motion.div variants={itemVariants} key={app.id} className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-gray-800">{app.schemeTitle}</span>
                        <span className="text-[9px] text-gray-400 font-mono">#{app.id}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 text-[10px] text-gray-400">
                        <span>Submitted: {app.appliedDate}</span>
                        <span>•</span>
                        <span>Aadhaar: {app.personalDetails.aadhaar}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto justify-between">
                      <span className={`inline-block text-[10px] px-2.5 py-1 rounded-sm border font-semibold tracking-wide ${statusColors[app.status]}`}>
                        {statusLabels[app.status]}
                      </span>
                      <button 
                        onClick={() => navigate(`/citizen/tracking?id=${app.id}`)}
                        className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600 transition flex items-center justify-center text-xs gap-1 cursor-pointer w-full sm:w-auto"
                      >
                        <span>Track File</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Right sidebar bank seedings verification */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Bank validation card */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 space-y-4">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide pb-1.5 border-b border-gray-100 flex items-center">
                <Landmark className="w-4.5 h-4.5 mr-2 text-emerald-700" /> DBT Bank Map Node
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400 font-medium">Bank Name:</span>
                  <span className="font-bold text-slate-800">{citizenProfile.bankName}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400 font-medium">Account Number:</span>
                  <span className="font-bold text-slate-800 font-mono">******{citizenProfile.bankAccount.slice(-5)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400 font-medium">NPCI Mapping:</span>
                  <span className="font-bold text-emerald-600 flex items-center bg-emerald-50 px-1.5 py-0.5 rounded-sm">
                    <ShieldCheck className="w-3 h-3 mr-1" /> ACTIVE
                  </span>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-[10px] text-emerald-800 leading-relaxed">
                Your bank account successfully mapping with UIDAI demographic nodes. Grants will disburse smoothly.
              </div>
            </div>

            {/* Quick Links box */}
            <div className="bg-[#0f172a] text-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 space-y-3.5">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Direct Actions</h3>
              <div className="grid grid-cols-1 gap-2 text-xs font-semibold">
                <Link to="/schemes" className="w-full py-2.5 px-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition flex items-center justify-between">
                  <span>Browse Schemes Catalog</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </Link>
                <Link to="/citizen/installments" className="w-full py-2.5 px-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition flex items-center justify-between">
                  <span>Track Released DBT Cash</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </Link>
                <Link to="/profile" className="w-full py-2.5 px-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition flex items-center justify-between">
                  <span>Edit Profile Parameters</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};
