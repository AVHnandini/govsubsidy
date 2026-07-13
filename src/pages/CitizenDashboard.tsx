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
      <div className="space-y-6 relative min-h-screen bg-transparent" id="citizen_dashboard_root">
        <div className="relative z-10 space-y-6">
        {/* Upper Greeting Banner */}
        <div className="p-6 bg-white rounded-xl border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold text-gray-900">Welcome back, {citizenProfile.name}</h1>
            <p className="text-sm text-gray-500">Beneficiary Reference: <span className="font-medium text-gray-900">{citizenProfile.id}</span> | Aadhaar Verified</p>
          </div>
          <div className="flex gap-2">
            <Link 
              to="/schemes"
              className="bg-black hover:bg-gray-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              Explore Schemes
            </Link>
          </div>
        </div>

        {/* Dashboard Metrics Panel */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <motion.div variants={itemVariants} className="p-5 bg-white rounded-xl border border-gray-200 flex flex-col justify-center">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Applied Schemes</p>
            <h3 className="text-3xl font-semibold text-gray-900 mt-2">{totalApplied}</h3>
            <p className="text-xs text-gray-400 mt-1">Successfully registered submissions</p>
          </motion.div>

          <motion.div variants={itemVariants} className="p-5 bg-white rounded-xl border border-gray-200 flex flex-col justify-center">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Awaiting Sanctions</p>
            <h3 className="text-3xl font-semibold text-gray-900 mt-2">{pendingApps}</h3>
            <p className="text-xs text-gray-400 mt-1">Under verification by officers</p>
          </motion.div>

          <motion.div variants={itemVariants} className="p-5 bg-white rounded-xl border border-gray-200 flex flex-col justify-center">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Funds Transferred</p>
            <h3 className="text-3xl font-semibold text-gray-900 mt-2">₹{totalDisbursed.toLocaleString('en-IN')}</h3>
            <p className="text-xs text-gray-400 mt-1">Credited directly to bank</p>
          </motion.div>
        </motion.div>

        {/* Middle layout: Active Applications Tracker + Bank Status */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Recent application lists on left panel */}
          <div className="lg:col-span-8 p-6 bg-white rounded-xl border border-gray-200 space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">My Applications</h2>
              <Link to="/citizen/tracking" className="text-sm text-black font-medium hover:underline">View All</Link>
            </div>

            {citizenApps.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-sm">You have not submitted any scheme applications yet.</p>
                <Link to="/schemes" className="inline-block mt-3 bg-gray-100 text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
                  Browse Schemes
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
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-900">{app.schemeTitle}</span>
                        <span className="text-xs text-gray-400 font-mono">#{app.id}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                        <span>Submitted: {app.appliedDate}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto justify-between">
                      <span className="inline-block text-xs px-2.5 py-1 rounded-md border border-gray-200 bg-gray-50 text-gray-700 font-medium">
                        {statusLabels[app.status]}
                      </span>
                      <button 
                        onClick={() => navigate(`/citizen/tracking?id=${app.id}`)}
                        className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 transition text-sm font-medium cursor-pointer w-full sm:w-auto"
                      >
                        Track File
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Right sidebar bank seedings verification */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick Links box */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Quick Links</h3>
              <div className="grid grid-cols-1 gap-2 text-sm font-medium">
                <Link to="/schemes" className="w-full py-2.5 px-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition text-gray-700">
                  Browse Schemes Catalog
                </Link>
                <Link to="/citizen/installments" className="w-full py-2.5 px-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition text-gray-700">
                  Track Released Cash
                </Link>
                <Link to="/profile" className="w-full py-2.5 px-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition text-gray-700">
                  Edit Profile
                </Link>
              </div>
            </div>
          </div>

        </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
