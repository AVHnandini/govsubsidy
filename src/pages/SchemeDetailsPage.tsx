import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  ArrowLeft, 
  Landmark, 
  GraduationCap, 
  Sprout, 
  Sun, 
  Home, 
  HeartPulse, 
  Calendar, 
  BadgeDollarSign, 
  UserCheck, 
  FileText, 
  CheckCircle,
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';

export const SchemeDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { schemes } = useApp();
  const navigate = useNavigate();

  const scheme = schemes.find(s => s.id === id);

  if (!scheme) {
    return (
      <DashboardLayout>
        <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl">
          <p className="text-gray-400 font-bold mb-2">Scheme Not Found</p>
          <button onClick={() => navigate('/schemes')} className="text-purple-800 underline font-bold text-xs">
            Return to Catalogue
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const categoryIcons: Record<string, React.ReactNode> = {
    agriculture: <Sprout className="w-5 h-5 text-emerald-600" />,
    education: <GraduationCap className="w-5 h-5 text-sky-600" />,
    energy: <Sun className="w-5 h-5 text-amber-500" />,
    housing: <Home className="w-5 h-5 text-indigo-600" />,
    healthcare: <HeartPulse className="w-5 h-5 text-rose-600" />
  };

  const faqs = [
    { q: "What is Direct Benefit Transfer (DBT)?", a: "Direct Benefit Transfer is a mechanism where subsidy/grant amounts are credited directly into the citizen's Aadhaar-linked bank account without any third-party handling, reducing corruption and delays." },
    { q: "Do I need to submit paper physical documents?", a: "No! All document uploads (including Aadhaar, Income Proof, Caste Certificates) are handled entirely online in this portal. Digital copies are forwarded directly to the Verification Officer." },
    { q: "How long does the verification take?", a: "Typically, document verification by the local sub-divisional Verification Officer is completed within 3 to 5 business days, and final sanction by the District Officer occurs within 1 week of verification." }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6" id="scheme_details_page_root">
        
        {/* Back Link & Title Header */}
        <div className="space-y-3">
          <Link to="/schemes" className="inline-flex items-center text-xs font-bold text-purple-800 hover:text-purple-900 transition">
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            <span>Return to Scheme Catalogue</span>
          </Link>
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col lg:flex-row justify-between items-start gap-6">
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap gap-2 items-center text-xs">
                <span className="flex items-center bg-slate-100 border border-gray-200 text-gray-700 px-2.5 py-1 rounded-sm font-semibold">
                  {categoryIcons[scheme.category] || <BadgeDollarSign className="w-4 h-4 mr-1" />}
                  <span className="ml-1.5 capitalize">{scheme.category.replace('_', ' ')}</span>
                </span>
                <span className="text-slate-400">|</span>
                <span className="font-semibold text-slate-500">{scheme.department}</span>
              </div>

              <h1 className="text-xl lg:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
                {scheme.title}
              </h1>

              <p className="text-[11px] text-gray-500 font-medium font-mono uppercase">{scheme.ministry}</p>
            </div>

            <div className="bg-slate-50 border border-gray-100 p-4 rounded-2xl min-w-xs space-y-3.5">
              <div className="flex justify-between items-baseline">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Financial Aid</span>
                <span className="text-lg font-extrabold text-purple-900">₹{scheme.subsidyAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-xs border-t border-gray-200/80 pt-2.5">
                <span className="text-slate-500 font-semibold">Disbursed installments:</span>
                <span className="font-bold text-slate-800">{scheme.installmentCount} Stages</span>
              </div>
              <Link 
                to={`/schemes/${scheme.id}/apply`}
                className="w-full py-2.5 bg-purple-800 hover:bg-purple-900 text-white text-xs font-bold rounded-xl transition flex items-center justify-center space-x-1 shadow-sm"
              >
                <span>Apply for this Scheme</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Layout details split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left panel info */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Description Card */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-3.5">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-gray-100 pb-2">Scheme Description</h2>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                {scheme.description}
              </p>
            </div>

            {/* Benefit Breakdown */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-3.5">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-gray-100 pb-2 flex items-center">
                <BadgeDollarSign className="w-4.5 h-4.5 mr-2 text-purple-800" /> Benefit details & distribution pattern
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                {scheme.benefits}
              </p>
              <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-[11px] text-emerald-800">
                Payments are made exclusively through <span className="font-bold">Direct Benefit Transfer (DBT)</span> using Aadhaar Payment Bridge (APB) to prevent leakages and track milestones.
              </div>
            </div>

            {/* FAQs */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-gray-100 pb-2 flex items-center">
                <HelpCircle className="w-4.5 h-4.5 mr-2 text-indigo-800" /> Frequently Asked Questions
              </h2>
              <div className="space-y-3 divide-y divide-gray-100">
                {faqs.map((faq, idx) => (
                  <div key={idx} className={`pt-3 ${idx === 0 ? 'pt-0' : ''}`}>
                    <p className="text-xs font-bold text-slate-800">Q: {faq.q}</p>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right panel requirements criteria */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Eligibility Parameters */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-gray-100 pb-2 flex items-center">
                <UserCheck className="w-4.5 h-4.5 mr-2 text-emerald-700" /> Eligibility Criteria
              </h2>
              <ul className="space-y-3.5">
                {scheme.eligibilityCriteria.map((crit, idx) => (
                  <li key={idx} className="flex items-start text-xs font-medium text-gray-600">
                    <CheckCircle className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0 mr-2.5 mt-0.5" />
                    <span>{crit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Required Documents Checklist */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-gray-100 pb-2 flex items-center">
                <FileText className="w-4.5 h-4.5 mr-2 text-purple-800" /> Required Documents Checklist
              </h2>
              <ul className="space-y-3">
                {scheme.requiredDocuments.map((doc, idx) => (
                  <li key={idx} className="flex items-center text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200/60 p-2.5 rounded-lg">
                    <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-800 font-bold flex items-center justify-center text-[10px] mr-3">
                      {idx + 1}
                    </span>
                    <span className="truncate">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Department stats card */}
            <div className="bg-[#0f172a] text-white p-6 rounded-2xl border border-slate-800 space-y-4">
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Department Allocation</p>
                <h4 className="text-sm font-bold text-slate-200 mt-1">{scheme.department}</h4>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-3.5 text-xs font-medium">
                <div>
                  <p className="text-slate-500">Allocated Budget:</p>
                  <p className="font-bold text-slate-100">₹{(scheme.totalAllocation / 10000000).toFixed(1)} Cr</p>
                </div>
                <div>
                  <p className="text-slate-500">Disbursed Funds:</p>
                  <p className="font-bold text-emerald-400">₹{(scheme.disbursedAmount / 10000000).toFixed(1)} Cr</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};
