import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  FileText, 
  CheckCircle2, 
  XCircle, 
  ShieldAlert, 
  Compass, 
  Clock, 
  MessageSquare, 
  ChevronRight,
  ArrowRight,
  BadgeAlert
} from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';

export const ApplicationTrackingPage: React.FC = () => {
  const { citizenProfile, applications } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedAppId, setSelectedAppId] = useState<string>('');

  const citizenApps = applications.filter(app => app.citizenId === citizenProfile.id);

  // Synchronize URL search parameters with tracking selection
  useEffect(() => {
    const appId = searchParams.get('id');
    if (appId) {
      setSelectedAppId(appId);
    } else if (citizenApps.length > 0 && !selectedAppId) {
      setSelectedAppId(citizenApps[0].id);
    }
  }, [searchParams, citizenApps]);

  const activeApp = applications.find(app => app.id === selectedAppId);

  // Timeline nodes template
  const steps = [
    { label: 'Application Submitted', desc: 'File successfully recorded in portal registry.' },
    { label: 'Document Verification', desc: 'Aadhaar, revenue deeds, and income statements audited by local Verifier.' },
    { label: 'Grant Sanctioning', desc: 'District Budget Officer completes final allocation sign-off.' },
    { label: 'Direct Benefit Transfer', desc: 'Disbursements schedule and Direct transfers (DBT) triggered.' }
  ];

  const getStepStatus = (stepIndex: number, currentStep: number, appStatus: string) => {
    const adjustedStepIndex = stepIndex + 1;
    
    if (appStatus.includes('rejected')) {
      // If rejected at verifier step (step 2)
      if (appStatus === 'rejected_by_verifier' && adjustedStepIndex === 2) {
        return 'failed';
      }
      // If rejected at district step (step 3)
      if (appStatus === 'rejected_by_district' && adjustedStepIndex === 3) {
        return 'failed';
      }
    }

    if (currentStep >= adjustedStepIndex) {
      return 'completed';
    } else if (currentStep + 1 === adjustedStepIndex) {
      return 'active';
    } else {
      return 'pending';
    }
  };

  const getTimelineBadge = (status: string) => {
    switch (status) {
      case 'failed':
        return <XCircle className="w-6 h-6 text-red-500 bg-white" />;
      case 'completed':
        return <CheckCircle2 className="w-6 h-6 text-emerald-600 bg-white" />;
      case 'active':
        return <Clock className="w-6 h-6 text-purple-800 bg-white animate-spin" />;
      case 'pending':
      default:
        return <div className="w-5 h-5 rounded-full border-4 border-gray-200 bg-white"></div>;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6" id="application_tracking_page_root">
        
        {/* Title Header */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">Application File Tracking</h1>
            <p className="text-xs text-gray-500 mt-1">Check the multi-stage review status of your submitted government subsidy applications.</p>
          </div>

          {/* Quick selection selector */}
          {citizenApps.length > 0 && (
            <div className="flex items-center space-x-2">
              <label className="text-xs text-gray-400 font-bold uppercase tracking-wider">Select Application:</label>
              <select
                value={selectedAppId}
                onChange={(e) => {
                  setSelectedAppId(e.target.value);
                  setSearchParams({ id: e.target.value });
                }}
                className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-semibold focus:outline-hidden"
              >
                {citizenApps.map((app) => (
                  <option key={app.id} value={app.id}>
                    {app.schemeTitle.slice(0, 20)}... ({app.id})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Tracking Details Area */}
        {citizenApps.length === 0 ? (
          <div className="bg-white text-center py-16 px-6 border border-gray-200 rounded-2xl max-w-lg mx-auto">
            <Compass className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-slate-800 font-bold text-sm">No Applications Active</h3>
            <p className="text-gray-400 text-xs mt-1">You have not submitted any applications to track yet. Explore the catalogue and submit a file.</p>
            <Link to="/schemes" className="inline-block mt-4 bg-purple-800 hover:bg-purple-900 text-white text-xs font-bold px-4 py-2 rounded-lg transition">
              Explore Schemes Catalogue
            </Link>
          </div>
        ) : !activeApp ? (
          <div className="text-center py-12 bg-white rounded-2xl border">
            <p className="text-gray-400 font-bold">Please select an application</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Timeline Map on Left */}
            <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-gray-100 space-y-6">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-gray-100 pb-3">
                Workflow Tracking: {activeApp.schemeTitle}
              </h2>

              <div className="relative pl-6 border-l-2 border-gray-200 ml-4 space-y-8">
                {steps.map((step, idx) => {
                  const status = getStepStatus(idx, activeApp.currentStep, activeApp.status);
                  
                  return (
                    <div key={idx} className="relative">
                      {/* Timeline dot */}
                      <span className="absolute -left-[37px] top-0 z-10 bg-white">
                        {getTimelineBadge(status)}
                      </span>

                      <div className="space-y-1">
                        <h3 className={`text-xs font-bold ${
                          status === 'failed' ? 'text-red-600' :
                          status === 'completed' ? 'text-emerald-800 font-bold' :
                          status === 'active' ? 'text-purple-800' : 'text-gray-400'
                        }`}>
                          {step.label}
                        </h3>
                        <p className="text-xs text-gray-500 leading-relaxed font-medium">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Officer Logs and Actions on Right */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Active Status Header Card */}
              <div className="bg-slate-900 text-white p-6 rounded-2xl space-y-3">
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">File Reference</p>
                  <h4 className="font-bold text-base mt-1 flex items-center">
                    <FileText className="w-4.5 h-4.5 mr-2 text-sky-400" />
                    {activeApp.id}
                  </h4>
                </div>

                <div className="border-t border-slate-800 pt-3 flex justify-between text-xs">
                  <span className="text-slate-400">Date Filed:</span>
                  <span className="font-bold text-slate-200">{activeApp.appliedDate}</span>
                </div>

                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Current Phase:</span>
                  <span className="font-extrabold text-sky-400 uppercase tracking-wider">
                    {activeApp.status.replace('_', ' ').replace('_', ' ')}
                  </span>
                </div>
              </div>

              {/* Remarks logs */}
              {(activeApp.verifierComment || activeApp.districtOfficerComment) && (
                <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide pb-1.5 border-b border-gray-100 flex items-center">
                    <MessageSquare className="w-4.5 h-4.5 mr-2 text-purple-800" /> Official Processing Comments
                  </h3>

                  <div className="space-y-4">
                    {activeApp.verifierComment && (
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-1.5 text-xs">
                        <p className="text-gray-400 font-semibold uppercase text-[9px] tracking-wider">Verification Officer Remark:</p>
                        <p className="font-medium text-slate-700 leading-relaxed">{activeApp.verifierComment}</p>
                      </div>
                    )}

                    {activeApp.districtOfficerComment && (
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-1.5 text-xs">
                        <p className="text-gray-400 font-semibold uppercase text-[9px] tracking-wider">District Officer Remark:</p>
                        <p className="font-medium text-slate-700 leading-relaxed">{activeApp.districtOfficerComment}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Action prompts if rejected */}
              {activeApp.status.includes('rejected') && (
                <div className="bg-red-50 border border-red-200 p-5 rounded-2xl text-xs space-y-3 text-red-800">
                  <div className="flex items-center space-x-2 text-red-700 font-bold uppercase tracking-wider">
                    <BadgeAlert className="w-4.5 h-4.5" />
                    <span>Application Blocked</span>
                  </div>
                  <p className="leading-relaxed font-medium">
                    The processing of this file was rejected. Review the verifier comments above, adjust your documents/data details, and file a resubmission.
                  </p>
                  <Link 
                    to={`/schemes/${activeApp.schemeId}/apply`}
                    className="inline-flex items-center text-red-900 font-bold hover:underline"
                  >
                    <span>Resubmit Application</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              )}

              {/* Installments quick link if approved */}
              {(activeApp.status === 'disbursing' || activeApp.status === 'completed') && (
                <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl text-xs space-y-2.5 text-emerald-800">
                  <p className="font-bold uppercase tracking-wider text-[10px]">Direct Benefit Transfer Calendar</p>
                  <p className="font-medium leading-relaxed">
                    This subsidy has been successfully sanctioned. Installment releases have been scheduled and are tracking online.
                  </p>
                  <Link 
                    to="/citizen/installments" 
                    className="text-emerald-900 font-bold hover:underline flex items-center"
                  >
                    <span>View Scheduled Bank Transfers</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              )}

            </div>

          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
