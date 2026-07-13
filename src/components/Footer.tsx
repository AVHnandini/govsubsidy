import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
      <div className="bg-white px-6 py-3 rounded-full border border-gray-200 shadow-[0_4px_20px_rgb(0,0,0,0.08)] pointer-events-auto flex items-center space-x-5 text-[12px] font-medium text-gray-600">
        <div className="flex items-center space-x-2 text-black">
          <span className="font-bold tracking-tight">GovGrant</span>
        </div>
        <div className="w-px h-3.5 bg-gray-200"></div>
        <div className="flex space-x-5">
          <a href="#" className="hover:text-black transition-colors">Terms</a>
          <a href="#" className="hover:text-black transition-colors">Privacy</a>
          <a href="#" className="hover:text-black transition-colors">Support</a>
        </div>
      </div>
    </footer>
  );
};

