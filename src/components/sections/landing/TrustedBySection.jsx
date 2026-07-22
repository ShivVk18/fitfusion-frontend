import React from 'react';
import { Marquee } from '../../ui/Marquee';
import { Sparkles, Zap, Shield, Flame, Activity, Trophy } from 'lucide-react';

export const TrustedBySection = () => {
  const marqueeItems = [
    <div className="flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-[#F7F6F3] dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-xs font-bold text-[#171717] dark:text-white font-heading">
      <Sparkles size={14} className="text-[#7B6A58]" />
      <span>Supercharged AI Coach Engine</span>
    </div>,
    <div className="flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-[#F7F6F3] dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-xs font-bold text-[#171717] dark:text-white font-heading">
      <Zap size={14} className="text-[#7B6A58]" />
      <span>Autonomous Macro Architecture</span>
    </div>,
    <div className="flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-[#F7F6F3] dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-xs font-bold text-[#171717] dark:text-white font-heading">
      <Flame size={14} className="text-[#7B6A58]" />
      <span>Progressive Overload Tracking</span>
    </div>,
    <div className="flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-[#F7F6F3] dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-xs font-bold text-[#171717] dark:text-white font-heading">
      <Activity size={14} className="text-[#7B6A58]" />
      <span>Real-time Metabolic Recomposition</span>
    </div>,
    <div className="flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-[#F7F6F3] dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-xs font-bold text-[#171717] dark:text-white font-heading">
      <Trophy size={14} className="text-[#7B6A58]" />
      <span>Swiss Minimalist Aesthetics</span>
    </div>,
    <div className="flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-[#F7F6F3] dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-xs font-bold text-[#171717] dark:text-white font-heading">
      <Shield size={14} className="text-[#7B6A58]" />
      <span>Hostel & PG Cooking Customizer</span>
    </div>,
  ];

  return (
    <section className="py-10 border-y border-[#E8E6E2] dark:border-[#262626] bg-[#FFFFFF] dark:bg-[#171717] transition-colors duration-200">
      <div className="max-w-7xl mx-auto space-y-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#6B6B6B] dark:text-[#A3A3A3] text-center font-body">
          Powered by Next-Gen Athletic Engineering & Magic UI Components
        </p>
        <Marquee items={marqueeItems} speed={30} />
      </div>
    </section>
  );
};

export default TrustedBySection;
