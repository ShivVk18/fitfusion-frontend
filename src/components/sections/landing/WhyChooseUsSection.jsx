import React from 'react';
import { Card } from '../../ui/card';
import { Badge } from '../../ui/Badge';
import { motion } from 'framer-motion';
import {
  Dumbbell, TrendingUp, ShieldCheck, Brain, Utensils,
  BarChart3, Moon, Flame, Zap, Activity, Target, Users
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Intelligent Fitness Coach',
    description: 'Chat with an AI coach that understands your biometrics, history, and goals in real-time.',
    badge: 'AI Powered',
  },
  {
    icon: Dumbbell,
    title: 'Adaptive Split Generator',
    description: 'Generates personalized workout splits based on biomechanics, experience level, and physical limitations.',
    badge: 'Intelligent',
  },
  {
    icon: TrendingUp,
    title: 'Plateau Detection System',
    description: 'Calculates weight velocity and automatically flags fat loss plateaus before momentum stalls.',
    badge: 'Predictive',
  },
  {
    icon: ShieldCheck,
    title: 'Multi-Variable Recovery',
    description: 'Sleep, soreness, fatigue, stress and hydration compute into a precise 0-100 CNS readiness score.',
    badge: 'Recovery Science',
  },
  {
    icon: Utensils,
    title: 'Personalized Nutrition Planner',
    description: 'Generates macros, meal plans and diet goals tuned to your living setup, cuisine, and budget.',
    badge: 'Nutrition',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Visual trend curves, body mass charts, and performance analytics visualized in real-time.',
    badge: 'Data Viz',
  },
  {
    icon: Moon,
    title: 'Sleep & HRV Tracking',
    description: 'Log sleep quality and recovery state for tailored recommendations on rest and deload days.',
    badge: 'Biometrics',
  },
  {
    icon: Flame,
    title: 'Streak & Consistency Tracker',
    description: 'Maintain training consistency with intelligent streak tracking and daily readiness insights.',
    badge: 'Consistency',
  },
  {
    icon: Target,
    title: 'Goal-Based Protocols',
    description: 'Weight Loss, Muscle Gain, Recomposition, and Endurance protocols auto-adjust over time.',
    badge: 'Goal Adaptive',
  },
];

export const WhyChooseUsSection = () => {
  return (
    <section id="features" className="py-24 max-w-7xl mx-auto px-6 space-y-16">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <Badge variant="accent">Architecture & Craftsmanship</Badge>
        <h2 className="text-3xl md:text-4xl font-bold text-[#171717] dark:text-white tracking-tight font-heading">
          Built for those who demand precision.
        </h2>
        <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] font-body leading-relaxed">
          Every feature is engineered with scientific rigor — no fluff, no bloat. Just elite athletic intelligence.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const isFeatured = index === 0; // First card gets special treatment
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
              className={`group relative bg-[#FFFFFF] dark:bg-[#171717] border border-[#E8E6E2] dark:border-[#262626] rounded-2xl p-6 space-y-4 hover:border-[#7B6A58]/50 dark:hover:border-[#7B6A58]/60 hover:shadow-[0_8px_32px_rgba(123,106,88,0.1)] dark:hover:shadow-[0_8px_32px_rgba(123,106,88,0.08)] transition-all duration-200 overflow-hidden ${
                isFeatured ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {/* Subtle accent dot on hover */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#7B6A58]/5 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#F7F6F3] dark:bg-[#262626] flex items-center justify-center text-[#171717] dark:text-white group-hover:bg-[#7B6A58]/10 dark:group-hover:bg-[#7B6A58]/20 transition-colors">
                  <Icon size={20} className="text-[#7B6A58] dark:text-[#C5B39E]" />
                </div>
                <Badge variant="outline" className="text-[10px]">{feature.badge}</Badge>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-[#171717] dark:text-white font-heading leading-snug">{feature.title}</h3>
                <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] leading-relaxed font-body">{feature.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
