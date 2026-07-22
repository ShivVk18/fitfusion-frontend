import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/Badge';
import { CreditCard, Check, Sparkles, Lock, ArrowUpRight } from 'lucide-react';

export const Subscription = () => {
  return (
    <div className="space-y-8 font-body max-w-5xl mx-auto">
      {/* Header */}
      <div className="border-b border-[#E8E6E2] dark:border-[#262626] pb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-[#7B6A58] dark:text-[#C5B39E] uppercase tracking-wider">Access Plans</span>
          <h1 className="text-3xl font-bold text-[#171717] dark:text-white tracking-tight mt-1 font-heading">Premium Tiers & Billing</h1>
        </div>
        <Badge variant="accent">Subscription Studio</Badge>
      </div>

      {/* Hero Announcement banner */}
      <div className="relative overflow-hidden bg-[#171717] text-white p-8 rounded-3xl border border-[#262626] shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute inset-0 bg-radial from-[#7B6A58]/20 via-transparent to-transparent opacity-60 pointer-events-none" />
        <div className="space-y-3 relative z-10 max-w-xl">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#C5B39E] border border-white/10 font-heading">
            <Sparkles size={12} />
            <span>FitFusion Elite</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight font-heading">Unleash Next-Gen Fitness Intelligence</h2>
          <p className="text-sm text-[#A3A3A3] leading-relaxed">
            Our premium AI engine subscriptions are currently in private beta. Early adopters will receive lifetime promotional access upon official release.
          </p>
        </div>
        <div className="relative z-10 shrink-0">
          <div className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-center backdrop-blur-md">
            <span className="block text-xs uppercase tracking-widest text-[#A3A3A3] font-bold">Status</span>
            <span className="text-sm font-extrabold text-[#C5B39E] tracking-wide uppercase mt-1 block">Coming Soon</span>
          </div>
        </div>
      </div>

      {/* Tiers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative pt-4">
        {/* Basic Tier Card */}
        <Card className="flex flex-col justify-between border-dashed">
          <div>
            <CardHeader className="border-b border-[#E8E6E2] dark:border-[#262626] pb-5">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A3A3A3]">Active Tier</span>
                <Badge variant="secondary">Current</Badge>
              </div>
              <CardTitle className="text-2xl font-bold font-heading mt-2">Free Athlete</CardTitle>
              <CardDescription>Core workout logging and metrics calculations</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-baseline">
                <span className="text-4xl font-extrabold font-heading text-[#171717] dark:text-white">$0</span>
                <span className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] ml-2">/ month</span>
              </div>
              <ul className="space-y-3 text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                <li className="flex items-center space-x-2.5">
                  <Check size={14} className="text-emerald-500" />
                  <span>Manual workout planning & logs creation</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check size={14} className="text-emerald-500" />
                  <span>Physical biometrics tracking</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check size={14} className="text-emerald-500" />
                  <span>Sleep & CNS recovery tracking logs</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check size={14} className="text-emerald-500" />
                  <span>Standard data analytics graphs</span>
                </li>
              </ul>
            </CardContent>
          </div>
          <div className="p-6 pt-0">
            <Button variant="secondary" size="md" className="w-full" disabled>
              Current Active Plan
            </Button>
          </div>
        </Card>

        {/* Premium Plan Card (Blurred Overlay) */}
        <div className="relative group">
          <Card className="flex flex-col justify-between h-full border-[#C5B39E]/30 bg-radial from-[#7B6A58]/5 via-transparent to-transparent">
            <div>
              <CardHeader className="border-b border-[#E8E6E2] dark:border-[#262626] pb-5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7B6A58] dark:text-[#C5B39E] font-heading flex items-center gap-1">
                    <Sparkles size={12} /> Elite Tier
                  </span>
                  <Badge variant="accent">Private Beta</Badge>
                </div>
                <CardTitle className="text-2xl font-bold font-heading mt-2">Elite AI Strategist</CardTitle>
                <CardDescription>Synthesize deep fitness logs via proprietary AI pipelines</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-baseline">
                  <span className="text-4xl font-extrabold font-heading text-[#171717] dark:text-white">$19</span>
                  <span className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] ml-2">/ month</span>
                </div>
                <ul className="space-y-3 text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                  <li className="flex items-center space-x-2.5">
                    <Check size={14} className="text-[#7B6A58] dark:text-[#C5B39E]" />
                    <span>Unlimited AI Diet Plan & Workout Split synthesizers</span>
                  </li>
                  <li className="flex items-center space-x-2.5">
                    <Check size={14} className="text-[#7B6A58] dark:text-[#C5B39E]" />
                    <span>Plates Macro Scanner (AI Multimodal Camera upload)</span>
                  </li>
                  <li className="flex items-center space-x-2.5">
                    <Check size={14} className="text-[#7B6A58] dark:text-[#C5B39E]" />
                    <span>Advanced recovery insights and coaching summaries</span>
                  </li>
                  <li className="flex items-center space-x-2.5">
                    <Check size={14} className="text-[#7B6A58] dark:text-[#C5B39E]" />
                    <span>Custom model selection configurations</span>
                  </li>
                </ul>
              </CardContent>
            </div>
            <div className="p-6 pt-0">
              <Button variant="accent" size="md" className="w-full flex items-center justify-center gap-1">
                Request Early Invite <ArrowUpRight size={14} />
              </Button>
            </div>
          </Card>

          {/* Coming Soon Blur Filter Screen overlay */}
          <div className="absolute inset-0 bg-white/10 dark:bg-black/10 backdrop-blur-[3px] rounded-3xl flex items-center justify-center border border-[#E8E6E2] dark:border-[#262626] pointer-events-none select-none transition-all duration-300">
            <div className="bg-[#FFFFFF] dark:bg-[#171717] border border-[#E8E6E2] dark:border-[#262626] p-6 rounded-2xl shadow-xl text-center space-y-2 pointer-events-auto max-w-[240px]">
              <div className="w-10 h-10 rounded-full bg-[#7B6A58]/15 text-[#7B6A58] dark:text-[#C5B39E] flex items-center justify-center mx-auto">
                <Lock size={18} />
              </div>
              <h4 className="font-bold text-sm text-[#171717] dark:text-white font-heading">Launching Soon</h4>
              <p className="text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3]">This plan will become available during early public beta testing phase.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
