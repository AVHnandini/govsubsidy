import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Scheme } from '../types';
import { Landmark, PlusCircle, LineChart, ShieldCheck, DollarSign, ListOrdered, CheckCircle2, PlayCircle, Plus, Trash2 } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';

export const AdminDashboard: React.FC = () => {
  const { schemes, installments, stats, addNewScheme, releaseInstallment } = useApp();
  
  const [activeTab, setActiveTab] = useState<'analytics' | 'create_scheme' | 'treasury'>('analytics');

  // Scheme Form States
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('');
  const [ministry, setMinistry] = useState('');
  const [category, setCategory] = useState<Scheme['category']>('agriculture');
  const [description, setDescription] = useState('');
  const [benefits, setBenefits] = useState('');
  const [eligibilityCriteria, setEligibilityCriteria] = useState<string[]>(['']);
  const [requiredDocuments, setRequiredDocuments] = useState<string[]>(['']);
  const [totalAllocation, setTotalAllocation] = useState<number>(50000000);
  const [subsidyAmount, setSubsidyAmount] = useState<number>(10000);
  const [installmentCount, setInstallmentCount] = useState<number>(3);

  // Field helpers
  const handleAddCriteria = () => setEligibilityCriteria([...eligibilityCriteria, '']);
  const handleRemoveCriteria = (index: number) => {
    setEligibilityCriteria(eligibilityCriteria.filter((_, idx) => idx !== index));
  };
  const handleCriteriaChange = (index: number, val: string) => {
    const next = [...eligibilityCriteria];
    next[index] = val;
    setEligibilityCriteria(next);
  };

  const handleAddDoc = () => setRequiredDocuments([...requiredDocuments, '']);
  const handleRemoveDoc = (index: number) => {
    setRequiredDocuments(requiredDocuments.filter((_, idx) => idx !== index));
  };
  const handleDocChange = (index: number, val: string) => {
    const next = [...requiredDocuments];
    next[index] = val;
    setRequiredDocuments(next);
  };

  const handleCreateSchemeSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !department.trim() || !description.trim()) {
      alert('Please fill out all primary scheme details.');
      return;
    }

    const filteredCrit = eligibilityCriteria.filter(c => c.trim() !== '');
    const filteredDocs = requiredDocuments.filter(d => d.trim() !== '');

    if (filteredCrit.length === 0 || filteredDocs.length === 0) {
      alert('Please add at least one eligibility criterion and one required document.');
      return;
    }

    addNewScheme({
      title,
      department,
      ministry,
      category,
      description,
      benefits,
      eligibilityCriteria: filteredCrit,
      requiredDocuments: filteredDocs,
      financialYear: '2026-27',
      totalAllocation,
      subsidyAmount,
      installmentCount
    });

    alert(`Successfully launched new scheme: "${title}"! Notification sent to all citizens.`);
    
    // Clear Form
    setTitle('');
    setDepartment('');
    setMinistry('');
    setDescription('');
    setBenefits('');
    setEligibilityCriteria(['']);
    setRequiredDocuments(['']);
    setTotalAllocation(50000000);
    setSubsidyAmount(10000);
    setInstallmentCount(3);
    setActiveTab('analytics');
  };

  // Find processing / pending installments for treasury desk
  const pendingPayments = installments.filter(i => i.status === 'processing' || i.status === 'pending');

  return (
    <DashboardLayout>
      <div className="space-y-6" id="admin_dashboard_root">
        
        {/* Header */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">System Administrator Panel</h1>
            <p className="text-xs text-gray-500 mt-1">Configure welfare schemes, review general ledger stats, and authorize treasury direct transfer releases.</p>
          </div>

          <div className="flex bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'analytics' ? 'bg-white text-slate-900 shadow-xs' : 'text-gray-500 hover:text-slate-800'
              }`}
            >
              System Analytics
            </button>
            <button
              onClick={() => setActiveTab('treasury')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'treasury' ? 'bg-white text-slate-900 shadow-xs' : 'text-gray-500 hover:text-slate-800'
              }`}
            >
              DBT Treasury Desk
            </button>
            <button
              onClick={() => setActiveTab('create_scheme')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'create_scheme' ? 'bg-white text-slate-900 shadow-xs' : 'text-gray-500 hover:text-slate-800'
              }`}
            >
              Launch Scheme
            </button>
          </div>
        </div>

        {/* 1. SYSTEM ANALYTICS VIEW */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {/* Stats Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Consolidated Disbursed</p>
                <h3 className="text-lg md:text-xl font-extrabold text-slate-900 mt-1">₹{(stats.totalDisbursedAmount / 10000000).toFixed(2)} Cr</h3>
                <p className="text-[10px] text-emerald-600 font-semibold mt-1">Cleared RBI-DBT transfers</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Total Budget Sanctions</p>
                <h3 className="text-lg md:text-xl font-extrabold text-slate-900 mt-1">₹{(stats.totalSanctionedAmount / 10000000).toFixed(2)} Cr</h3>
                <p className="text-[10px] text-gray-400 mt-1">Sanctioned district budgets</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Active Subsidies Catalog</p>
                <h3 className="text-lg md:text-xl font-extrabold text-slate-900 mt-1">{stats.totalSchemesActive} Live</h3>
                <p className="text-[10px] text-gray-400 mt-1">Accepting online uploads</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Processed Applications</p>
                <h3 className="text-lg md:text-xl font-extrabold text-slate-900 mt-1">{stats.totalApplicationsReceived} Files</h3>
                <p className="text-[10px] text-indigo-600 font-semibold mt-1">Directly audited by verifiers</p>
              </div>
            </div>

            {/* SVG Visualizations Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Category distribution bar chart */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide border-b border-gray-100 pb-3 flex items-center">
                  <LineChart className="w-4.5 h-4.5 mr-2 text-purple-800" />
                  Ministry Allocation Proportions (FY 2026-27)
                </h3>

                <div className="space-y-4 text-xs font-semibold text-gray-600">
                  <div className="space-y-1.5">
                    <div className="flex justify-between">
                      <span>Agriculture & Farmers Welfare (₹15 Cr Allocation)</span>
                      <span className="font-bold text-slate-800">74.6% Disbursed</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full" style={{ width: '74.6%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between">
                      <span>New & Renewable Energy (₹8.5 Cr Allocation)</span>
                      <span className="font-bold text-slate-800">49.4% Disbursed</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: '49.4%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between">
                      <span>School Education & Literacy (₹5 Cr Allocation)</span>
                      <span className="font-bold text-slate-800">62.0% Disbursed</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div className="h-full bg-sky-500 rounded-full" style={{ width: '62%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between">
                      <span>Ministry of Rural Development (₹24 Cr Allocation)</span>
                      <span className="font-bold text-slate-800">77.0% Disbursed</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 rounded-full" style={{ width: '77%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* System logs info */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide border-b border-gray-100 pb-3 flex items-center">
                  <ShieldCheck className="w-4.5 h-4.5 mr-2 text-purple-800" />
                  System Audit Logs (Simulated)
                </h3>

                <div className="space-y-3.5 font-mono text-[10px] text-gray-500">
                  <div className="flex items-start space-x-2 border-b border-gray-100 pb-2.5 last:border-0 last:pb-0">
                    <span className="text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded-sm">INFO</span>
                    <div className="leading-relaxed">
                      <p className="font-semibold text-slate-700">Aadhaar Verification Node Online</p>
                      <p className="mt-0.5">Retrieved successfully 124,050 citizen indexes from National demographics registers.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2 border-b border-gray-100 pb-2.5 last:border-0 last:pb-0">
                    <span className="text-purple-600 font-bold bg-purple-50 px-1.5 py-0.5 rounded-sm">DBT</span>
                    <div className="leading-relaxed">
                      <p className="font-semibold text-slate-700">NPCI Map Synchronization Complete</p>
                      <p className="mt-0.5">Connected State Bank of India & Bank of Baroda direct routing routers. Latency: 12ms.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2 pb-2.5 last:border-0 last:pb-0">
                    <span className="text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded-sm">AUDIT</span>
                    <div className="leading-relaxed">
                      <p className="font-semibold text-slate-700">Sanction Threshold Audited</p>
                      <p className="mt-0.5">Consolidated district budgets are within 85% safety limits of national welfare reserve allocations.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 2. DIRECT TRANSFERS (TREASURY) RELEASE VIEW */}
        {activeTab === 'treasury' && (
          <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-gray-100 pb-3">
              Treasury Pending Disbursements Queue
            </h2>

            {pendingPayments.length === 0 ? (
              <div className="text-center py-16 text-gray-400 text-xs">
                <DollarSign className="w-10 h-10 text-gray-300 mx-auto mb-2 animate-pulse" />
                <p className="font-bold">Treasury ledger clear.</p>
                <p className="mt-1">All sanctioned installments are already released or pending sanctioning.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs divide-y divide-gray-100 font-medium text-gray-600">
                  <thead>
                    <tr className="text-slate-400 uppercase font-bold tracking-wider text-[10px]">
                      <th className="pb-3.5 pl-2">Reference ID</th>
                      <th className="pb-3.5">Scheme Grant</th>
                      <th className="pb-3.5">Inst. #</th>
                      <th className="pb-3.5">Value (₹)</th>
                      <th className="pb-3.5">Current Status</th>
                      <th className="pb-3.5 pr-2 text-right">DBT Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {pendingPayments.map((inst) => (
                      <tr key={inst.id} className="hover:bg-slate-50/50 transition">
                        <td className="py-4 font-mono text-[11px] text-slate-950 pl-2">#{inst.id}</td>
                        <td className="py-4 font-bold text-slate-800 max-w-xs truncate">{inst.schemeTitle}</td>
                        <td className="py-4">{inst.installmentNumber}</td>
                        <td className="py-4 font-bold text-slate-900">₹{inst.amount.toLocaleString('en-IN')}</td>
                        <td className="py-4">
                          <span className={`inline-block text-[10px] px-2 py-0.5 rounded border font-bold capitalize ${
                            inst.status === 'processing' 
                              ? 'bg-amber-50 text-amber-800 border-amber-200 animate-pulse' 
                              : 'bg-gray-100 text-gray-500 border-gray-200'
                          }`}>
                            {inst.status}
                          </span>
                        </td>
                        <td className="py-4 pr-2 text-right">
                          <button
                            onClick={() => {
                              releaseInstallment(inst.id);
                              alert(`DBT authorized! ₹${inst.amount.toLocaleString('en-IN')} released to applicant's Aadhaar-mapped bank node.`);
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] px-3 py-1.5 rounded-lg transition inline-flex items-center space-x-1 cursor-pointer shadow-xs"
                          >
                            <PlayCircle className="w-3.5 h-3.5" />
                            <span>Authorize Transfer</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* 3. NEW SCHEME CONFIGURATOR */}
        {activeTab === 'create_scheme' && (
          <form onSubmit={handleCreateSchemeSubmit} className="bg-white p-6 rounded-2xl border border-gray-100 space-y-6">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-gray-100 pb-3">
              Configure New Grant / Subsidy Scheme
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              
              <div className="space-y-1.5 col-span-2">
                <label className="text-slate-700 font-bold">Scheme Official Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. PM Suryodaya Yojana (Solar Subsidy program)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 hover:border-gray-300 focus:bg-white rounded-lg font-medium focus:outline-hidden"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-700 font-bold">Administering Department</label>
                <input 
                  type="text" 
                  placeholder="e.g. Department of School Education"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 hover:border-gray-300 focus:bg-white rounded-lg font-medium focus:outline-hidden"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-700 font-bold">Nodal Ministry</label>
                <input 
                  type="text" 
                  placeholder="e.g. Ministry of Education"
                  value={ministry}
                  onChange={(e) => setMinistry(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 hover:border-gray-300 focus:bg-white rounded-lg font-medium focus:outline-hidden"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-700 font-bold">Sector Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Scheme['category'])}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 focus:bg-white rounded-lg font-semibold focus:outline-hidden"
                >
                  <option value="agriculture">Agriculture</option>
                  <option value="education">Education</option>
                  <option value="energy">Green Energy</option>
                  <option value="housing">Housing</option>
                  <option value="healthcare">Healthcare & Insurance</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-700 font-bold">Total Allocation Budget (₹)</label>
                <input 
                  type="number" 
                  value={totalAllocation}
                  onChange={(e) => setTotalAllocation(Number(e.target.value))}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 hover:border-gray-300 focus:bg-white rounded-lg font-medium focus:outline-hidden"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-700 font-bold">Subsidy Grant Value Per Beneficiary (₹)</label>
                <input 
                  type="number" 
                  value={subsidyAmount}
                  onChange={(e) => setSubsidyAmount(Number(e.target.value))}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 hover:border-gray-300 focus:bg-white rounded-lg font-medium focus:outline-hidden"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-700 font-bold">Installment Disbursements Counts</label>
                <input 
                  type="number" 
                  min={1} 
                  max={12}
                  value={installmentCount}
                  onChange={(e) => setInstallmentCount(Number(e.target.value))}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 hover:border-gray-300 focus:bg-white rounded-lg font-medium focus:outline-hidden"
                  required
                />
              </div>

              <div className="space-y-1.5 col-span-2">
                <label className="text-slate-700 font-bold">Program Description</label>
                <textarea 
                  placeholder="Input detailed background, targets and context..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 focus:bg-white rounded-lg font-medium focus:outline-hidden"
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-1.5 col-span-2">
                <label className="text-slate-700 font-bold">Financial Benefits Structure</label>
                <textarea 
                  placeholder="Input distribution timeline details (e.g. ₹6000 per year paid in 3 installments)..."
                  value={benefits}
                  onChange={(e) => setBenefits(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 focus:bg-white rounded-lg font-medium focus:outline-hidden"
                  rows={2}
                  required
                />
              </div>

              {/* Dynamic list: Eligibility checklist */}
              <div className="col-span-2 space-y-2 pt-2 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <label className="text-slate-700 font-bold">Eligibility Criteria Parameters List</label>
                  <button
                    type="button"
                    onClick={handleAddCriteria}
                    className="text-xs text-purple-800 font-bold hover:underline flex items-center space-x-1 cursor-pointer"
                  >
                    <Plus className="w-4.5 h-4.5" />
                    <span>Add Parameter</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {eligibilityCriteria.map((crit, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <span className="text-[10px] text-gray-400 font-bold">#{idx + 1}</span>
                      <input 
                        type="text" 
                        placeholder="e.g. Household annual family income must not exceed ₹2.5 Lakhs"
                        value={crit}
                        onChange={(e) => handleCriteriaChange(idx, e.target.value)}
                        className="flex-1 p-2 bg-gray-50 border border-gray-200 hover:border-gray-300 focus:bg-white rounded-lg font-semibold focus:outline-hidden"
                        required
                      />
                      {eligibilityCriteria.length > 1 && (
                        <button 
                          type="button" 
                          onClick={() => handleRemoveCriteria(idx)}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic list: Required Documents checklist */}
              <div className="col-span-2 space-y-2 pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <label className="text-slate-700 font-bold">Required Documents Checklist</label>
                  <button
                    type="button"
                    onClick={handleAddDoc}
                    className="text-xs text-purple-800 font-bold hover:underline flex items-center space-x-1 cursor-pointer"
                  >
                    <Plus className="w-4.5 h-4.5" />
                    <span>Add Document File Type</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {requiredDocuments.map((doc, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <span className="text-[10px] text-gray-400 font-bold">#{idx + 1}</span>
                      <input 
                        type="text" 
                        placeholder="e.g. Income Certificate issued by competent Revenue Authority"
                        value={doc}
                        onChange={(e) => handleDocChange(idx, e.target.value)}
                        className="flex-1 p-2 bg-gray-50 border border-gray-200 hover:border-gray-300 focus:bg-white rounded-lg font-semibold focus:outline-hidden"
                        required
                      />
                      {requiredDocuments.length > 1 && (
                        <button 
                          type="button" 
                          onClick={() => handleRemoveDoc(idx)}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-purple-800 hover:bg-purple-900 text-white text-xs font-bold rounded-xl transition flex items-center justify-center space-x-1 cursor-pointer shadow-sm"
            >
              <PlusCircle className="w-5 h-5" />
              <span>Launch New Subsidy Scheme</span>
            </button>
          </form>
        )}

      </div>
    </DashboardLayout>
  );
};
