import React from 'react';
import { Link } from 'react-router';

export const LandingFooter = () => {
  return (
    <footer className="bg-[#FFFFFF] dark:bg-[#111111] border-t border-[#E8E6E2] dark:border-[#262626] py-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 text-xs">
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-[#171717] dark:bg-white text-[#F7F6F3] dark:text-[#171717] flex items-center justify-center font-bold text-sm font-heading">
              F
            </div>
            <span className="font-bold text-sm text-[#171717] dark:text-white font-heading">FitFusion AI</span>
          </div>
          <p className="text-[#6B6B6B] dark:text-[#A3A3A3]">Precision editorial fitness platform crafted for high performers.</p>
        </div>

        <div>
          <h5 className="font-bold text-[#171717] dark:text-white mb-3 font-heading uppercase text-[11px] tracking-wider">Platform</h5>
          <ul className="space-y-2 text-[#6B6B6B] dark:text-[#A3A3A3]">
            <li><a href="#features" className="hover:text-[#171717] dark:hover:text-white transition-colors">Split Generator</a></li>
            <li><a href="#showcase" className="hover:text-[#171717] dark:hover:text-white transition-colors">Coaching Dialogue</a></li>
            <li><a href="#dashboard" className="hover:text-[#171717] dark:hover:text-white transition-colors">Recovery Readiness</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-[#171717] dark:text-white mb-3 font-heading uppercase text-[11px] tracking-wider">Resources</h5>
          <ul className="space-y-2 text-[#6B6B6B] dark:text-[#A3A3A3]">
            <li><a href="#faq" className="hover:text-[#171717] dark:hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#pricing" className="hover:text-[#171717] dark:hover:text-white transition-colors">Pricing</a></li>
            <li><Link to="/login" className="hover:text-[#171717] dark:hover:text-white transition-colors">Login</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-[#171717] dark:text-white mb-3 font-heading uppercase text-[11px] tracking-wider">Legal</h5>
          <ul className="space-y-2 text-[#6B6B6B] dark:text-[#A3A3A3]">
            <li><span className="hover:text-[#171717] dark:hover:text-white cursor-pointer transition-colors">Privacy Policy</span></li>
            <li><span className="hover:text-[#171717] dark:hover:text-white cursor-pointer transition-colors">Terms of Service</span></li>
            <li><span className="hover:text-[#171717] dark:hover:text-white cursor-pointer transition-colors">Security Overview</span></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-[#E8E6E2] dark:border-[#262626] text-xs text-[#6B6B6B] dark:text-[#A3A3A3] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>&copy; 2026 FitFusion AI. Built for peak physical performance.</p>
        <div className="flex space-x-6">
          <span className="hover:text-[#171717] dark:hover:text-white cursor-pointer transition-colors">Twitter</span>
          <span className="hover:text-[#171717] dark:hover:text-white cursor-pointer transition-colors">GitHub</span>
          <span className="hover:text-[#171717] dark:hover:text-white cursor-pointer transition-colors">Discord</span>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
