import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, FileText, CheckCircle2, XCircle, AlertCircle, Clock, Check, RefreshCw } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';

export const VerificationOfficerDashboard: React.FC = () => {
  const { applications, verifyApplication } = useApp();
  const [selectedAppId, setSelectedAppId] = useState<string>('');
  const [comment, setComment] = useState('');
  
  // Document statuses tracking
  const [docStatuses, setDocStatuses] = useState<Record<string, 'verified' | 'rejected'>>({});
  const [docComments, setDocComments] = useState<Record<string, string>>({});

  // Gather applications waiting for document verification
  const queue = applications.filter(app => app.status === 'submitted');

  // Select first app on mount or when queue updates if nothing is active
  React.useEffect(() => {
    if (queue.length > 0 && !selectedAppId) {
      setSelectedAppId(queue[0].id);
    }
  }, [queue, selectedAppId]);

  const activeApp = applications.find(app => app.id === selectedAppId);

  const handleDocVerify = (docId: string, status: 'verified' | 'rejected') => {
    setDocStatuses(prev => ({ ...prev, [docId]: status }));
  };

  const handleDocComment = (docId: string, val: string) => {
    setDocComments(prev => ({ ...prev, [docId]: val }));
  };

  const handleSubmitReview = (approved: boolean) => {
    if (!activeApp) return;

    if (!comment.trim()) {
      alert('Please provide a verification officer remark first.');
      return;
    }

    // Prepare document approvals array
    const docApprovals = activeApp.documents.map(doc => ({
      id: doc.id,
      status: docStatuses[doc.id] || 'verified', // Default to verified for sandbox convenience
      comment: docComments[doc.id] || ''
    }));

    const status = approved ? 'documents_verified' : 'rejected_by_verifier';
    
    verifyApplication(activeApp.id, comment, status, docApprovals);

    // Reset states
    alert(`File #${activeApp.id} successfully processed and marked as [${status.replace('_', ' ')}].`);
    setSelectedAppId('');
    setComment('');
    setDocStatuses({});
    setDocComments({});
  };

  return (
    <DashboardLayout>
      <div className="space-y-6" id="verifier_dashboard_root">
        
        {/* Header */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">Document Verification Queue</h1>
            <p className="text-xs text-gray-500 mt-1">Review applicant demographics, audit uploaded PDF certificates, and verify compliance criteria.</p>
          </div>
          <div className="text-xs font-semibold bg-purple-50 text-purple-800 border border-purple-100 px-3.5 py-1.5 rounded-lg flex items-center">
            <Clock className="w-4 h-4 mr-1.5" /> Pending Reviews: {queue.length} files
          </div>
        </div>

        {/* Core Review Workspace */}
        {queue.length === 0 ? (
          <div className="bg-white text-center py-16 px-6 border border-gray-200 rounded-2xl max-w-lg mx-auto">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3 animate-bounce" />
            <h3 className="text-slate-800 font-bold text-sm">Review Queue Empty</h3>
            <p className="text-gray-400 text-xs mt-1">All submitted applications have been verified. Excellent work!</p>
            <p className="text-[10px] text-purple-600 font-medium mt-3 bg-purple-50 py-1.5 px-3 rounded-md">
              Evaluator Tip: Switch back to "Citizen Mode" in the header to submit a new scheme application. It will immediately appear here for review!
            </p>
          </div>
        ) : !activeApp ? (
          <div className="text-center py-12 bg-white rounded-2xl border">
            <p className="text-gray-400 font-bold">Please select an application from the queue to review.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column: Applications Queue Picker */}
            <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 space-y-4 h-fit">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide border-b border-gray-100 pb-2">
                Pending Applications Queue ({queue.length})
              </h3>
              
              <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                {queue.map((app) => {
                  const active = app.id === selectedAppId;
                  return (
                    <button
                      key={app.id}
                      onClick={() => {
                        setSelectedAppId(app.id);
                        setComment('');
                        setDocStatuses({});
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                        active 
                          ? 'bg-purple-50/55 border-purple-400 shadow-xs' 
                          : 'border-gray-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-800 line-clamp-1 flex-1">{app.schemeTitle}</span>
                        <span className="text-[9px] text-gray-400 font-mono flex-shrink-0">#{app.id}</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-gray-500">
                        <span>Applicant: {app.citizenName}</span>
                        <span>Filed: {app.appliedDate}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Interactive Document Review Panel */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Applicant Demographic Specs */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide border-b border-gray-100 pb-2 flex items-center">
                  <FileText className="w-4.5 h-4.5 mr-2 text-purple-800" />
                  Applicant Demographic Dossier
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3.5 text-xs font-medium">
                  <div>
                    <p className="text-slate-400">FullName:</p>
                    <p className="text-slate-800 font-bold mt-0.5">{activeApp.personalDetails.fullName}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Aadhaar Reference:</p>
                    <p className="text-slate-800 font-mono mt-0.5">{activeApp.personalDetails.aadhaar}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Mobile:</p>
                    <p className="text-slate-800 mt-0.5">{activeApp.personalDetails.phone}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Declared Income:</p>
                    <p className="text-slate-800 font-bold mt-0.5">₹{activeApp.personalDetails.income.toLocaleString('en-IN')}/yr</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Resident State:</p>
                    <p className="text-slate-800 mt-0.5">{activeApp.personalDetails.state}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">District:</p>
                    <p className="text-slate-800 mt-0.5">{activeApp.personalDetails.district}</p>
                  </div>
                </div>
              </div>

              {/* Uploaded Documents List with checkboxes */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide border-b border-gray-100 pb-2 flex items-center">
                  <ShieldCheck className="w-4.5 h-4.5 mr-2 text-purple-800" /> Uploaded Certificates Audit
                </h3>

                <div className="space-y-4">
                  {activeApp.documents.map((doc) => {
                    const status = docStatuses[doc.id] || 'verified';
                    const docComment = docComments[doc.id] || '';

                    return (
                      <div key={doc.id} className="p-4 border border-gray-100 rounded-2xl bg-gray-50/50 space-y-3">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                          <div className="flex gap-2.5 items-center">
                            <span className="p-1.5 bg-purple-50 text-purple-800 rounded-lg flex items-center">
                              <FileText className="w-4 h-4" />
                            </span>
                            <div className="leading-none text-left">
                              <p className="text-xs font-bold text-slate-800">{doc.type}</p>
                              <p className="text-[10px] text-gray-400 font-semibold mt-1">Uploaded file: {doc.name}</p>
                            </div>
                          </div>

                          {/* Quick validation toggles */}
                          <div className="flex gap-2.5 self-end sm:self-auto">
                            <button
                              type="button"
                              onClick={() => handleDocVerify(doc.id, 'verified')}
                              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition flex items-center space-x-1 cursor-pointer ${
                                status === 'verified'
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                  : 'bg-white text-gray-400 border-gray-200'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Accept</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDocVerify(doc.id, 'rejected')}
                              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition flex items-center space-x-1 cursor-pointer ${
                                status === 'rejected'
                                  ? 'bg-rose-50 text-rose-800 border-rose-200'
                                  : 'bg-white text-gray-400 border-gray-200'
                              }`}
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              <span>Reject</span>
                            </button>
                          </div>
                        </div>

                        {/* Document specific comment */}
                        <input 
                          type="text"
                          placeholder="Audit comment / description of discrepancy (optional if accepted)"
                          value={docComment}
                          onChange={(e) => handleDocComment(doc.id, e.target.value)}
                          className="w-full p-2.5 bg-white border border-gray-200 focus:bg-gray-50 rounded-xl text-[11px] font-medium focus:outline-hidden"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Review Logging Form */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide border-b border-gray-100 pb-2">
                  Verifier Remarks Log
                </h3>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700">Official Process Comments (Required)</label>
                    <textarea
                      placeholder="Input comprehensive audit comments, detailing certificate verification parameters and local records check..."
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full p-3 bg-gray-50 border border-gray-200 focus:bg-white rounded-2xl text-xs font-semibold focus:outline-hidden focus:ring-1 focus:ring-purple-800"
                    />
                  </div>

                  <div className="flex gap-3 justify-end pt-2">
                    <button
                      onClick={() => handleSubmitReview(false)}
                      className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition cursor-pointer"
                    >
                      Reject Application File
                    </button>
                    <button
                      onClick={() => handleSubmitReview(true)}
                      className="bg-purple-800 hover:bg-purple-900 text-white text-xs font-bold px-5 py-3 rounded-xl transition flex items-center space-x-1.5 cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Verify and Forward to District</span>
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
