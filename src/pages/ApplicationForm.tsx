import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Landmark, User, FileText, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';

export const ApplicationForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { schemes, citizenProfile } = useApp();
  const navigate = useNavigate();

  const scheme = schemes.find(s => s.id === id);

  // Form states
  const [fullName, setFullName] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [phone, setPhone] = useState('');
  const [income, setIncome] = useState<number>(0);
  const [state, setState] = useState('');
  const [district, setDistrict] = useState('');

  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifsc, setIfsc] = useState('');

  const [declaration, setDeclaration] = useState(false);

  // Sync profile details on load
  useEffect(() => {
    if (citizenProfile) {
      setFullName(citizenProfile.name);
      setAadhaar(citizenProfile.aadhaar);
      setPhone(citizenProfile.phone);
      setIncome(citizenProfile.income);
      setState(citizenProfile.state);
      setDistrict(citizenProfile.district);
      setBankName(citizenProfile.bankName);
      setAccountNumber(citizenProfile.bankAccount);
      setIfsc(citizenProfile.ifsc);
    }
  }, [citizenProfile]);

  if (!scheme) {
    return (
      <DashboardLayout>
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <p className="text-gray-400 font-bold mb-3">Scheme reference not found</p>
          <Link to="/schemes" className="text-purple-800 underline font-bold text-xs">Return to Catalog</Link>
        </div>
      </DashboardLayout>
    );
  }

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!declaration) {
      alert('Please accept the declaration checkbox to proceed.');
      return;
    }

    // Pass application details to state/storage or query parameter and navigate to upload step
    // We can save intermediate form to localStorage so the upload page can read and finalize the application in the context!
    const draftDetails = {
      schemeId: scheme.id,
      personalDetails: { fullName, aadhaar, phone, income, state, district },
      bankDetails: { bankName, accountNumber, ifsc }
    };
    localStorage.setItem('gov_draft_application', JSON.stringify(draftDetails));

    navigate(`/schemes/${scheme.id}/upload`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6" id="application_form_page_root">
        
        {/* Back navigation and header info */}
        <div className="space-y-3">
          <Link to={`/schemes/${scheme.id}`} className="inline-flex items-center text-xs font-bold text-purple-800 hover:text-purple-900 transition">
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            <span>Return to Scheme Details</span>
          </Link>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded-sm">Online Application</span>
              <h1 className="text-lg font-extrabold text-slate-900 mt-1.5">Apply for Subsidy Grant</h1>
              <p className="text-xs text-gray-500 mt-0.5">Scheme: <span className="font-semibold text-slate-800">{scheme.title}</span></p>
            </div>
            <div className="hidden sm:block text-right text-xs">
              <p className="text-slate-400">Step 1 of 2</p>
              <p className="font-bold text-slate-800">Primary Details</p>
            </div>
          </div>
        </div>

        {/* Step progress bar */}
        <div className="bg-gray-200 h-1 rounded-full overflow-hidden">
          <div className="w-1/2 h-full bg-purple-800"></div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleNextStep} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main inputs on left panel */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Section 1: Demographics */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-5">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider pb-1.5 border-b border-gray-100 flex items-center">
                <User className="w-4.5 h-4.5 mr-2 text-purple-800" /> Demographic & Contact Verification
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Full Name (As in Aadhaar)</label>
                  <input 
                    type="text" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full p-2.5 bg-gray-100 border border-gray-200 text-gray-500 rounded-lg text-xs" 
                    disabled 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Aadhaar Identification Number</label>
                  <input 
                    type="text" 
                    value={aadhaar}
                    className="w-full p-2.5 bg-gray-100 border border-gray-200 text-gray-500 rounded-lg text-xs font-mono" 
                    disabled 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Mobile Phone Number</label>
                  <input 
                    type="text" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs" 
                    required 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Annual Family Income (₹)</label>
                  <input 
                    type="number" 
                    value={income}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs" 
                    required 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">State of Residence</label>
                  <input 
                    type="text" 
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs" 
                    required 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">District</label>
                  <input 
                    type="text" 
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs" 
                    required 
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Bank Details */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-5">
              <div className="flex justify-between items-baseline border-b border-gray-100 pb-1.5">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center">
                  <Landmark className="w-4.5 h-4.5 mr-2 text-emerald-700" /> Direct Benefit Transfer Bank Parameters
                </h3>
                <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold">NPCI SECURED</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Bank Name</label>
                  <input 
                    type="text" 
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 focus:bg-white rounded-lg text-xs font-medium focus:ring-1 focus:ring-purple-800" 
                    required 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Aadhaar Seeded Account Number</label>
                  <input 
                    type="text" 
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 focus:bg-white rounded-lg text-xs font-mono font-medium focus:ring-1 focus:ring-purple-800" 
                    required 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">IFSC Code</label>
                  <input 
                    type="text" 
                    value={ifsc}
                    onChange={(e) => setIfsc(e.target.value.toUpperCase())}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 focus:bg-white rounded-lg text-xs font-mono font-medium focus:ring-1 focus:ring-purple-800" 
                    maxLength={11}
                    required 
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Declaration */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl space-y-4">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center">
                <ShieldCheck className="w-5 h-5 mr-2 text-emerald-400" /> Statutory Beneficiary Declaration
              </h3>
              
              <div className="flex items-start">
                <input 
                  type="checkbox" 
                  id="declaration_check"
                  checked={declaration}
                  onChange={(e) => setDeclaration(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500 mr-3 mt-1 cursor-pointer"
                />
                <label htmlFor="declaration_check" className="text-[11px] text-slate-300 leading-relaxed cursor-pointer select-none">
                  I hereby solemnly declare that all information furnished above is true, complete, and correct to the best of my knowledge. I understand that if any of the statements are found to be false or misstated, my application will be summarily rejected, and I will be liable under legal action as per DBT directives and IPC guidelines.
                </label>
              </div>
            </div>

            {/* Form actions */}
            <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-gray-100">
              <span className="text-xs text-gray-400 font-semibold">Verify details carefully before proceeding.</span>
              <button 
                type="submit"
                className="bg-purple-800 hover:bg-purple-900 text-white text-xs font-bold px-6 py-3 rounded-xl transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
              >
                <span>Save & Continue to Documents</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right sidebar instructions */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider pb-2 border-b border-gray-100 flex items-center">
                <FileText className="w-4.5 h-4.5 mr-2 text-purple-800" /> Guidelines
              </h3>
              
              <ul className="space-y-3">
                <li className="text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200/60 p-2.5 rounded-lg flex items-start">
                  <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-[10px] mr-2.5 flex-shrink-0">1</span>
                  <span>Review prepopulated fields extracted from your Aadhaar profile.</span>
                </li>
                <li className="text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200/60 p-2.5 rounded-lg flex items-start">
                  <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-[10px] mr-2.5 flex-shrink-0">2</span>
                  <span>Declare accurate family incomes. Subdivisional revenue registers are checked online.</span>
                </li>
                <li className="text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200/60 p-2.5 rounded-lg flex items-start">
                  <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-[10px] mr-2.5 flex-shrink-0">3</span>
                  <span>In the next step, you will upload PDF copies of required certificates.</span>
                </li>
              </ul>
            </div>

            {/* Scheme benefits summary box */}
            <div className="bg-[#138808]/5 border border-[#138808]/10 p-5 rounded-2xl text-xs space-y-3">
              <div className="flex items-center space-x-2 text-[#138808] font-bold uppercase tracking-wider text-[10px]">
                <CheckCircle2 className="w-4.5 h-4.5" />
                <span>Eligibility Matched</span>
              </div>
              <p className="font-semibold text-slate-800 leading-relaxed">
                Based on your profile, you meet the initial basic eligibility categories for this grant. Continue to complete document verification.
              </p>
            </div>

          </div>

        </form>
      </div>
    </DashboardLayout>
  );
};
