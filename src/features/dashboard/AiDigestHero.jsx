import React from 'react';
import { Sparkles, Flame, ShieldCheck } from 'lucide-react';

export const AiDigestHero = ({ recommendation, currentStreak = 0, recoveryScore = 85 }) => {
  return (
    <div className="bg-[#171717] dark:bg-[#0D0D0D] dark:border dark:border-[#262626] text-[#F7F6F3] p-8 rounded-2xl relative overflow-hidden shadow-sm">
      <div className="relative z-10 space-y-4 max-w-3xl">
        <div className="flex items-center space-x-2 text-[#A3927D]">
          <Sparkles size={18} />
          <span className="text-xs font-bold uppercase tracking-widest font-heading text-[#A3927D]">AI Personal Trainer Digest</span>
        </div>
        <p className="text-lg md:text-xl font-medium leading-relaxed font-body">
          &ldquo;{recommendation || 'Maintain your routine consistency and track nutrition targets daily.'}&rdquo;
        </p>
        <div className="flex items-center space-x-6 text-xs text-[#E8E6E2]/80 pt-2 border-t border-white/10 font-body">
          <div className="flex items-center space-x-1.5">
            <Flame size={14} className="text-[#A3927D]" />
            <span>Current Streak: <strong>{currentStreak} Days</strong></span>
          </div>
          <div className="flex items-center space-x-1.5">
            <ShieldCheck size={14} className="text-[#A3927D]" />
            <span>Recovery Readiness: <strong>{recoveryScore}%</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiDigestHero;
