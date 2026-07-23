import React from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/Badge';
import { Sparkles, ArrowRight } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section className="pt-36 pb-20 max-w-7xl mx-auto px-6 font-body">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1.0] }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-[#7B6A58]/25 bg-[#7B6A58]/10 text-[#7B6A58] dark:text-[#D4C3B3] text-xs font-semibold uppercase tracking-wider font-body">
            <Sparkles size={14} />
            <span>Editorial Fitness Intelligence</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#171717] dark:text-white tracking-tight leading-[1.05] font-heading">
            Precision training, <span className="text-[#7B6A58] dark:text-[#C5B39E] font-normal italic font-heading">crafted for results.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#6B6B6B] dark:text-[#A3A3A3] max-w-xl font-normal leading-relaxed font-body">
            Designed like a high-performance productivity engine. Custom workout splits, real-time plateau detection, diet optimization, and recovery scoring.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link to="/signup">
              <Button variant="accent" size="lg" className="shadow-xs font-heading">
                Start Free Protocol <ArrowRight size={18} />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary" size="lg" className="font-heading">
                Explore Studio
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Right Browser Frame Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="bg-[#FFFFFF] dark:bg-[#171717] border border-[#E8E6E2] dark:border-[#262626] rounded-2xl shadow-[0_16px_40px_rgba(23,23,23,0.06)] dark:shadow-none overflow-hidden transition-colors duration-200">
            {/* Window Controls */}
            <div className="px-4 py-3 bg-[#F7F6F3] dark:bg-[#262626] border-b border-[#E8E6E2] dark:border-[#333333] flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#E8E6E2] dark:bg-[#404040]" />
              <div className="w-3 h-3 rounded-full bg-[#E8E6E2] dark:bg-[#404040]" />
              <div className="w-3 h-3 rounded-full bg-[#E8E6E2] dark:bg-[#404040]" />
              <span className="text-[11px] font-semibold text-[#6B6B6B] dark:text-[#A3A3A3] ml-2 font-body">app.fitfusion.ai</span>
            </div>

            {/* Sample Dashboard Card Widget */}
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-[#E8E6E2] dark:border-[#262626]">
                <div>
                  <span className="text-[10px] text-[#7B6A58] dark:text-[#C5B39E] font-bold uppercase tracking-wider font-body">Today's Focus</span>
                  <h4 className="font-bold text-sm text-[#171717] dark:text-white font-heading">Day 1 — Upper Body Hypertrophy</h4>
                </div>
                <Badge variant="accent">Optimal Readiness</Badge>
              </div>

              <div className="space-y-2">
                <div className="p-3 bg-[#F7F6F3] dark:bg-[#262626] rounded-xl flex items-center justify-between text-xs font-body">
                  <span className="font-bold text-[#171717] dark:text-white">Barbell Bench Press</span>
                  <span className="text-[#6B6B6B] dark:text-[#A3A3A3]">4 Sets × 8 Reps @ 85kg</span>
                </div>
                <div className="p-3 bg-[#F7F6F3] dark:bg-[#262626] rounded-xl flex items-center justify-between text-xs font-body">
                  <span className="font-bold text-[#171717] dark:text-white">Incline Dumbbell Flyes</span>
                  <span className="text-[#6B6B6B] dark:text-[#A3A3A3]">3 Sets × 12 Reps</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-[#6B6B6B] dark:text-[#A3A3A3] font-body">
                <span>Daily Recovery Readiness</span>
                <span className="font-bold text-[#7B6A58] dark:text-[#C5B39E] font-heading">92 / 100</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
