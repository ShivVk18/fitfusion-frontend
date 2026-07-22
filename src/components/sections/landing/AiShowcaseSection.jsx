import React from 'react';
import { Badge } from '../../ui/Badge';
import { Sparkles } from 'lucide-react';

export const AiShowcaseSection = () => {
  return (
    <section id="showcase" className="py-24 bg-[#FFFFFF] dark:bg-[#111111] border-y border-[#E8E6E2] dark:border-[#262626] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Conversation UI */}
        <div className="p-6 bg-[#F7F6F3] dark:bg-[#1A1A1A] border border-[#E8E6E2] dark:border-[#262626] rounded-2xl space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-[#7B6A58] dark:text-[#C5B39E] uppercase tracking-wider pb-2 border-b border-[#E8E6E2] dark:border-[#262626]">
            <Sparkles size={16} />
            <span>AI Coach Dialogue</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-white dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] rounded-xl text-[#171717] dark:text-white">
              &ldquo;Should I deload this week? My bicep strength increased but my sleep was 6 hours.&rdquo;
            </div>

            <div className="p-4 bg-[#171717] dark:bg-[#0D0D0D] text-[#F7F6F3] rounded-xl space-y-2">
              <p className="font-semibold text-xs text-[#A3927D]">FitFusion AI:</p>
              <p>
                &ldquo;Your recovery readiness is at 68% due to sleep debt. I recommend maintaining current weight load without increasing sets today.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Description */}
        <div className="space-y-6">
          <Badge variant="accent">Supercharged AI Engine</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-[#171717] dark:text-white tracking-tight font-heading">
            Your AI Coach has entered the chat.
          </h2>
          <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] leading-relaxed font-body">
            AI doesn&apos;t guess, no cap. We compute your strength trend and fat loss velocity first, then feed the stats straight into our AI for advice that actually matches your vibe.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AiShowcaseSection;
