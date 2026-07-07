import React from 'react';
import { ExternalLink, ShieldAlert, BookOpen, HeartHandshake, PhoneCall, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0f172a] text-slate-400 text-xs border-t border-slate-800">
      {/* Upper support footer */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center space-x-2 text-white mb-4">
            <div className="w-6 h-6 bg-slate-800 rounded-sm flex items-center justify-center font-bold text-[10px] border border-slate-700">G</div>
            <span className="font-bold text-sm tracking-tight text-slate-100">State Scheme & DBT Portal</span>
          </div>
          <p className="leading-relaxed mb-4 text-slate-400">
            A state-of-the-art Direct Benefit Transfer (DBT) administration engine designed to streamline, automate, and transparently disburse subsidies, grants, and welfare aids directly to verification-approved citizen accounts.
          </p>
          <div className="text-[10px] text-slate-500 bg-slate-900 border border-slate-800 rounded-md p-2">
            Technical Support Helpline: <span className="text-blue-400 font-semibold">1800-111-5555</span> (9 AM to 6 PM)
          </div>
        </div>

        <div>
          <h4 className="text-slate-200 font-semibold mb-4 text-sm flex items-center">
            <BookOpen className="w-4 h-4 mr-2 text-sky-500" /> Useful Links
          </h4>
          <ul className="space-y-2 text-slate-400">
            <li>
              <a href="#" className="hover:text-white transition flex items-center">
                <span>National Portal of India</span> <ExternalLink className="w-3 h-3 ml-1 text-slate-600" />
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition flex items-center">
                <span>Direct Benefit Transfer (DBT) Bharat</span> <ExternalLink className="w-3 h-3 ml-1 text-slate-600" />
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition flex items-center">
                <span>MyScheme Portal India</span> <ExternalLink className="w-3 h-3 ml-1 text-slate-600" />
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition flex items-center">
                <span>Aadhaar UIDAI Portal</span> <ExternalLink className="w-3 h-3 ml-1 text-slate-600" />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-slate-200 font-semibold mb-4 text-sm flex items-center">
            <HeartHandshake className="w-4 h-4 mr-2 text-emerald-500" /> Scheme Categories
          </h4>
          <ul className="space-y-2 text-slate-400">
            <li><a href="#" className="hover:text-white transition">Agriculture & Farmer Support</a></li>
            <li><a href="#" className="hover:text-white transition">Education, Scholarships & Fellowships</a></li>
            <li><a href="#" className="hover:text-white transition">Green Energy & Solar Subsidies</a></li>
            <li><a href="#" className="hover:text-white transition">Rural & Urban Housing Grants</a></li>
            <li><a href="#" className="hover:text-white transition">Healthcare Benefits & Insurance</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-slate-200 font-semibold mb-4 text-sm flex items-center">
            <ShieldAlert className="w-4 h-4 mr-2 text-rose-500" /> Secure DBT Guidelines
          </h4>
          <p className="leading-relaxed mb-3">
            Please ensure your Aadhaar card is linked to your active Bank Account and enabled for National Payments Corporation of India (NPCI) mapping to receive installments.
          </p>
          <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-mono">
            <span className="bg-slate-950 px-2 py-1 rounded-sm border border-slate-800 text-emerald-400">SSL ENCRYPTED</span>
            <span className="bg-slate-950 px-2 py-1 rounded-sm border border-slate-800 text-sky-400">DBT ENABLED</span>
          </div>
        </div>
      </div>

      {/* Lower Copyright Area */}
      <div className="bg-slate-950 py-5 border-t border-slate-900 text-slate-500 text-[11px]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} National Informatics Centre (NIC). Designed and built with React & Tailwind CSS.
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-slate-300 transition">Terms of Service</a>
            <span>|</span>
            <a href="#" className="hover:text-slate-300 transition">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-slate-300 transition">Security Rules</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
