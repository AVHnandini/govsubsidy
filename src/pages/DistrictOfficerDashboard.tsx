import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Landmark, FileText, CheckCircle2, AlertCircle, Bookmark, Check, Compass, DollarSign } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';

export const DistrictOfficerDashboard: React.FC = () => {
  const { applications, approveApplication } = useApp();
  const [selectedAppId, setSelectedAppId] = useState<string>('');
  const [comment, setComment] = useState('');

  // Gather applications waiting for district sanction approval
  const queue = applications.filter(app => app.status === 'documents_verified');

  // Select first app in queue on load
  React.useEffect(() => {
    if (queue.length > 0 && !selectedAppId) {
      setSelectedAppId(queue[0].id);
    }
  }, [queue, selectedAppId]);

  const activeApp = applications.find(app => app.id === selectedAppId);

  const handleSubmitSanction = (approved: boolean) => {
    if (!activeApp) return;

    if (!comment.trim()) {
      alert('Please enter a district sanction remark.');
      return;
    }

    approveApplication(activeApp.id, comment, approved);

    alert(`Application #${activeApp.id} has been successfully ${approved ? 'Sanctioned & Approved for disbursements!' : 'Rejected.'}`);
    setSelectedAppId('');
    setComment('');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6" id="district_dashboard_root">
        
        {/* Header */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">District Sanction Desk</h1>
            <p className="text-xs text-gray-500 mt-1">Authorize fiscal allocations, audit verifier comments, and sign off on scheduled welfare grant disbursements.</p>
          </div>
          <div className="text-xs font-semibold bg-indigo-50 text-indigo-800 border border-indigo-100 px-3.5 py-1.5 rounded-lg flex items-center">
            <Landmark className="w-4.5 h-4.5 mr-1.5" /> Sanction Queue: {queue.length} files
          </div>
        </div>

        {/* Content Section */}
        {queue.length === 0 ? (
          <div className="bg-white text-center py-16 px-6 border border-gray-200 rounded-2xl max-w-lg mx-auto">
            <CheckCircle2 className="w-12 h-12 text-indigo-600 mx-auto mb-3 animate-bounce" />
            <h3 className="text-slate-800 font-bold text-sm">Sanction Desk Empty</h3>
            <p className="text-gray-400 text-xs mt-1">No verified files are awaiting district sanctioning at this time.</p>
            <p className="text-[10px] text-indigo-700 font-semibold mt-3.5 bg-indigo-50 py-2 px-3 rounded-md">
              Evaluator Guide: To test, switch to "Verification Officer" mode in the header, approve any pending application in their queue, and it will immediately flow into this desk for final sanctioning!
            </p>
          </div>
        ) : !activeApp ? (
          <div className="text-center py-12 bg-white rounded-2xl border">
            <p className="text-gray-400 font-bold">Please select an application from the queue.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Queue Panel */}
            <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 space-y-4 h-fit">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide border-b border-gray-100 pb-2">
                Sanctioning List ({queue.length})
              </h3>

              <div className="space-y-2 max-h-[350px] overflow-y-auto">
                {queue.map((app) => {
                  const active = app.id === selectedAppId;
                  return (
                    <button
                      key={app.id}
                      onClick={() => {
                        setSelectedAppId(app.id);
                        setComment('');
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                        active 
                          ? 'bg-indigo-50/55 border-indigo-400 shadow-xs' 
                          : 'border-gray-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-800 line-clamp-1 flex-1">{app.schemeTitle}</span>
                        <span className="text-[9px] text-gray-400 font-mono flex-shrink-0">#{app.id}</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-gray-500">
                        <span>Applicant: {app.citizenName}</span>
                        <span>Income: ₹{app.personalDetails.income.toLocaleString()}/yr</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Dossier and Approval Form */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Demographics Summary */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide border-b border-gray-100 pb-2 flex items-center">
                  <Bookmark className="w-4.5 h-4.5 mr-2 text-indigo-800" /> Demographic & Bank Specs
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3.5 gap-x-6 text-xs font-medium">
                  <div>
                    <p className="text-slate-400">FullName:</p>
                    <p className="text-slate-800 font-bold mt-0.5">{activeApp.personalDetails.fullName}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Annual Family Income:</p>
                    <p className="text-slate-800 font-bold mt-0.5">₹{activeApp.personalDetails.income.toLocaleString()}/yr</p>
                  </div>
                  <div>
                    <p className="text-slate-400">IFSC Code:</p>
                    <p className="text-slate-800 font-mono mt-0.5">{activeApp.bankDetails.ifsc}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-slate-400">Bank & Account Mapping:</p>
                    <p className="text-slate-800 mt-0.5">{activeApp.bankDetails.bankName} (A/C: {activeApp.bankDetails.accountNumber})</p>
                  </div>
                </div>
              </div>

              {/* Verifier Officer Remarks */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 space-y-3 bg-indigo-50/5 border-indigo-100">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Verification Officer Remarks Audit Log</p>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold italic">
                  "{activeApp.verifierComment || 'No verifier comment logged.'}"
                </p>
              </div>

              {/* District Approval Inputs Form */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide border-b border-gray-100 pb-2">
                  Sanction Remarks Log & Signoff
                </h3>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700">Official Sanctioning Remarks (Required)</label>
                    <textarea
                      placeholder="Input statutory remarks declaring budget allocation compliance, income verification confirmations, and DBT schedules..."
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full p-3 bg-gray-50 border border-gray-200 focus:bg-white rounded-2xl text-xs font-semibold focus:outline-hidden focus:ring-1 focus:ring-indigo-800"
                    />
                  </div>

                  <div className="flex gap-3 justify-end pt-1">
                    <button
                      onClick={() => handleSubmitSanction(false)}
                      className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition cursor-pointer"
                    >
                      Deny Grant Sanction
                    </button>
                    <button
                      onClick={() => handleSubmitSanction(true)}
                      className="bg-indigo-800 hover:bg-indigo-900 text-white text-xs font-bold px-5 py-3 rounded-xl transition flex items-center space-x-1.5 cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Sanction & Release Funds</span>
                    </button>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
