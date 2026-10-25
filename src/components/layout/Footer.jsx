import React from "react";
import { BRAND_LINE } from "@/utils/constants";

const Footer = () => {
  return (
    <footer id="contact" className="bg-background text-foreground py-32 px-6 border-t border-foreground/5 relative overflow-hidden transition-colors duration-500">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px] -ml-32 -mb-32" />
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          {/* Brand Col */}
          <div className="md:col-span-5">
            <div className="text-4xl font-black tracking-tighter mb-8 italic">CORE<span className="text-amber-500">AI</span></div>
            <p className="text-xl text-foreground/50 font-medium leading-relaxed max-w-md">
              {BRAND_LINE}
            </p>
            <div className="mt-12 flex space-x-6">
              {["TW", "IG", "LI", "YT"].map(social => (
                <a key={social} href="#" className="text-xs font-black tracking-widest hover:text-amber-500 transition-colors opacity-40 hover:opacity-100">{social}</a>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase mb-10 text-amber-500">SYSTEM</h4>
            <ul className="space-y-6">
              {["AI Trainer", "Nutrition Planner", "Analytics", "Performance"].map((item) => (
                <li key={item} className="text-sm font-bold hover:text-amber-500 transition-colors cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase mb-10 text-amber-500">CORP</h4>
            <ul className="space-y-6">
              {["Philosophy", "Research", "Security", "Careers"].map((item) => (
                <li key={item} className="text-sm font-bold hover:text-amber-500 transition-colors cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase mb-10 text-amber-500">NETWORK</h4>
            <div className="flex flex-col space-y-6">
              <p className="text-sm font-medium text-foreground/40 italic">Receive bi-weekly performance updates.</p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="EMAIL@SYSTEM.COM" 
                  className="w-full bg-transparent border-b border-foreground/20 py-4 text-xs font-bold tracking-widest focus:outline-none focus:border-amber-500 transition-all duration-500"
                />
                <button className="absolute right-0 bottom-4 text-xs font-black tracking-widest hover:text-amber-500 transition-colors">
                  JOIN →
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-foreground/5 pt-12 text-[9px] font-black tracking-[0.5em] opacity-20">
          <div>© 2024 CORE AI PERFORMANCE SYSTEMS. ENGINEERED FOR GROWTH.</div>
          <div className="flex space-x-12 mt-6 md:mt-0 uppercase">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Terms</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Audit</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
