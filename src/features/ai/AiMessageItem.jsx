import React, { useState } from 'react';
import {
  Dumbbell,
  TrendingUp,
  Utensils,
  ShieldCheck,
  Clock,
  Flame,
  Zap,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Moon,
  Droplets,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/button';

// Helper functions to identify structured data types safely
const isWorkoutPlan = (data) => {
  return Boolean(data && typeof data === 'object' && (Array.isArray(data.days) || Boolean(data.split_type) || Boolean(data.plan_name)));
};

const isDietPlan = (data) => {
  return Boolean(data && typeof data === 'object' && (Array.isArray(data.meals) || Boolean(data.calories && data.protein)));
};

const isProgressAnalysis = (data) => {
  return Boolean(data && typeof data === 'object' && (Boolean(data.plateauAnalysis) || Boolean(data.actionableTips) || (Boolean(data.summary) && Boolean(data.recommendedAdjustments))));
};

const isRecoveryAdvice = (data) => {
  return Boolean(data && typeof data === 'object' && (Boolean(data.recoveryScoreCategory) || Boolean(data.readinessStatus) || Boolean(data.sleepAdvice)));
};

// 1. Workout Plan Renderer
const WorkoutPlanCard = ({ data }) => {
  const [expandedDay, setExpandedDay] = useState(0);
  const days = Array.isArray(data?.days) ? data.days : [];

  return (
    <div className="space-y-4 text-xs font-body" data-testid="ai-workout-card">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8E6E2] dark:border-[#383838]">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-[#7B6A58]/15 dark:bg-[#7B6A58]/30 text-[#7B6A58] dark:text-[#C5B39E] flex items-center justify-center shrink-0">
            <Dumbbell size={16} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-[#171717] dark:text-white font-heading">
              {data.plan_name || 'Custom Training Protocol'}
            </h4>
            <p className="text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3]">
              {data.split_type || 'Standard Split'} • {data.duration || '4 Weeks'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {data.split_type && <Badge variant="accent">{data.split_type}</Badge>}
          <Badge variant="outline">{days.length} Days / Week</Badge>
        </div>
      </div>

      {days.length === 0 ? (
        <p className="text-[#6B6B6B] dark:text-[#A3A3A3] italic py-2">No exercise days listed in this plan.</p>
      ) : (
        <div className="space-y-3">
          {days.map((dayItem, dIdx) => {
            const isExpanded = expandedDay === dIdx || days.length <= 2;
            const exercises = Array.isArray(dayItem?.exercises) ? dayItem.exercises : [];

            return (
              <div
                key={dIdx}
                className="rounded-xl border border-[#E8E6E2] dark:border-[#333333] bg-[#FAFAF8] dark:bg-[#1F1F1F] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setExpandedDay(isExpanded && days.length > 1 ? -1 : dIdx)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-2.5">
                    <Calendar size={14} className="text-[#7B6A58] dark:text-[#C5B39E] shrink-0" />
                    <div>
                      <span className="font-bold text-xs text-[#171717] dark:text-white font-heading">
                        {dayItem.day || `Day ${dIdx + 1}`}
                      </span>
                      {dayItem.focus && (
                        <span className="ml-2 text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3]">
                          — {dayItem.focus}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] text-[#6B6B6B] dark:text-[#A3A3A3]">
                      {exercises.length} {exercises.length === 1 ? 'exercise' : 'exercises'}
                    </span>
                    {days.length > 2 && (isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-3 pt-1 border-t border-[#E8E6E2] dark:border-[#2E2E2E]">
                    {exercises.length === 0 ? (
                      <p className="text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3] italic py-1">Rest Day or Active Recovery.</p>
                    ) : (
                      <div className="divide-y divide-[#E8E6E2]/60 dark:divide-[#2E2E2E]">
                        {exercises.map((ex, eIdx) => (
                          <div key={eIdx} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <span className="font-medium text-xs text-[#171717] dark:text-white">
                              {ex.name || 'Custom Exercise'}
                            </span>
                            <div className="flex items-center space-x-2 text-[11px]">
                              <span className="px-2 py-0.5 rounded-md bg-[#EFECE6] dark:bg-[#2A2A2A] text-[#171717] dark:text-white font-medium">
                                {ex.sets || '3'} sets × {ex.reps || '10'} reps
                              </span>
                              {ex.rest && (
                                <span className="flex items-center space-x-1 text-[#6B6B6B] dark:text-[#A3A3A3]">
                                  <Clock size={11} />
                                  <span>{ex.rest}</span>
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// 2. Diet Plan Renderer
const DietPlanCard = ({ data }) => {
  const meals = Array.isArray(data?.meals) ? data.meals : [];

  return (
    <div className="space-y-4 text-xs font-body" data-testid="ai-diet-card">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8E6E2] dark:border-[#383838]">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/15 dark:bg-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Utensils size={16} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-[#171717] dark:text-white font-heading">
              {data.dietType || 'Targeted Nutrition Architecture'}
            </h4>
            <p className="text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3]">
              {data.goal || 'Optimized Metabolic Balance'} {data.cuisine ? `• ${data.cuisine}` : ''}
            </p>
          </div>
        </div>
        {data.budgetLevel && <Badge variant="outline">{data.budgetLevel}</Badge>}
      </div>

      {/* Macronutrient Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-[#FAFAF8] dark:bg-[#1F1F1F] border border-[#E8E6E2] dark:border-[#333333] text-center">
          <div className="flex items-center justify-center space-x-1 text-[#7B6A58] dark:text-[#C5B39E] mb-1">
            <Flame size={13} />
            <span className="text-[10px] uppercase font-bold tracking-wider">Calories</span>
          </div>
          <p className="font-heading font-bold text-sm text-[#171717] dark:text-white">
            {data.calories ? `${data.calories} kcal` : 'N/A'}
          </p>
        </div>

        <div className="p-2.5 rounded-xl bg-[#FAFAF8] dark:bg-[#1F1F1F] border border-[#E8E6E2] dark:border-[#333333] text-center">
          <div className="flex items-center justify-center space-x-1 text-emerald-600 dark:text-emerald-400 mb-1">
            <Zap size={13} />
            <span className="text-[10px] uppercase font-bold tracking-wider">Protein</span>
          </div>
          <p className="font-heading font-bold text-sm text-[#171717] dark:text-white">
            {data.protein || 'N/A'}
          </p>
        </div>

        <div className="p-2.5 rounded-xl bg-[#FAFAF8] dark:bg-[#1F1F1F] border border-[#E8E6E2] dark:border-[#333333] text-center">
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#6B6B6B] dark:text-[#A3A3A3] block mb-1">Carbs</span>
          <p className="font-heading font-bold text-sm text-[#171717] dark:text-white">
            {data.carbs || 'N/A'}
          </p>
        </div>

        <div className="p-2.5 rounded-xl bg-[#FAFAF8] dark:bg-[#1F1F1F] border border-[#E8E6E2] dark:border-[#333333] text-center">
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#6B6B6B] dark:text-[#A3A3A3] block mb-1">Fats</span>
          <p className="font-heading font-bold text-sm text-[#171717] dark:text-white">
            {data.fats || 'N/A'}
          </p>
        </div>
      </div>

      {/* Meals List */}
      {meals.length > 0 && (
        <div className="space-y-2.5 pt-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A3A3A3] block">
            Scheduled Daily Meals
          </span>
          {meals.map((meal, mIdx) => {
            const items = Array.isArray(meal?.items)
              ? meal.items
              : typeof meal?.items === 'string'
              ? [meal.items]
              : [];

            return (
              <div
                key={mIdx}
                className="p-3 rounded-xl border border-[#E8E6E2] dark:border-[#333333] bg-[#FAFAF8] dark:bg-[#1F1F1F] space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-xs text-[#171717] dark:text-white font-heading">
                      {meal.name || `Meal ${mIdx + 1}`}
                    </span>
                    {meal.time && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EFECE6] dark:bg-[#2A2A2A] text-[#6B6B6B] dark:text-[#A3A3A3]">
                        {meal.time}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 text-[10px] text-[#6B6B6B] dark:text-[#A3A3A3]">
                    {meal.calories && <span>{meal.calories} kcal</span>}
                    {meal.calories && meal.protein && <span>•</span>}
                    {meal.protein && <span className="font-medium text-[#171717] dark:text-white">{meal.protein} protein</span>}
                  </div>
                </div>

                {items.length > 0 && (
                  <ul className="list-disc list-inside space-y-0.5 text-[11px] text-[#404040] dark:text-[#D4D4D4] pl-1">
                    {items.map((it, iIdx) => (
                      <li key={iIdx}>{it}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// 3. Progress Analysis Renderer
const ProgressAnalysisCard = ({ data }) => {
  const tips = Array.isArray(data?.actionableTips) ? data.actionableTips : [];
  const adjustments = data?.recommendedAdjustments || {};

  return (
    <div className="space-y-4 text-xs font-body" data-testid="ai-progress-card">
      <div className="flex items-center space-x-2 pb-3 border-b border-[#E8E6E2] dark:border-[#383838]">
        <div className="w-7 h-7 rounded-lg bg-indigo-500/15 dark:bg-indigo-500/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
          <TrendingUp size={16} />
        </div>
        <div>
          <h4 className="font-bold text-sm text-[#171717] dark:text-white font-heading">
            Progress & Plateau Audit
          </h4>
          <p className="text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3]">Training consistency & volume trends</p>
        </div>
      </div>

      {data.summary && (
        <div className="p-3 rounded-xl bg-[#FAFAF8] dark:bg-[#1F1F1F] border border-[#E8E6E2] dark:border-[#333333]">
          <p className="text-xs text-[#171717] dark:text-white leading-relaxed font-medium">
            {data.summary}
          </p>
        </div>
      )}

      {data.plateauAnalysis && (
        <div className="p-3 rounded-xl bg-[#7B6A58]/10 dark:bg-[#7B6A58]/20 border border-[#7B6A58]/30 flex items-start space-x-2.5">
          <AlertTriangle size={15} className="text-[#7B6A58] dark:text-[#C5B39E] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-xs text-[#7B6A58] dark:text-[#C5B39E] block mb-0.5 font-heading">
              Plateau Diagnostic
            </span>
            <p className="text-[11px] text-[#171717] dark:text-[#EDEDED] leading-relaxed">
              {data.plateauAnalysis}
            </p>
          </div>
        </div>
      )}

      {tips.length > 0 && (
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A3A3A3] block">
            Actionable Recommendations
          </span>
          <div className="space-y-1.5">
            {tips.map((tip, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-lg border border-[#E8E6E2] dark:border-[#333333] bg-[#FAFAF8] dark:bg-[#1F1F1F] flex items-start space-x-2"
              >
                <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs text-[#171717] dark:text-white">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {(adjustments.workout || adjustments.nutrition) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {adjustments.workout && (
            <div className="p-3 rounded-xl border border-[#E8E6E2] dark:border-[#333333] bg-[#FAFAF8] dark:bg-[#1F1F1F]">
              <span className="font-bold text-[11px] text-[#7B6A58] dark:text-[#C5B39E] block mb-1">
                Workout Adjustment
              </span>
              <p className="text-[11px] text-[#171717] dark:text-white">{adjustments.workout}</p>
            </div>
          )}
          {adjustments.nutrition && (
            <div className="p-3 rounded-xl border border-[#E8E6E2] dark:border-[#333333] bg-[#FAFAF8] dark:bg-[#1F1F1F]">
              <span className="font-bold text-[11px] text-emerald-600 dark:text-emerald-400 block mb-1">
                Nutrition Adjustment
              </span>
              <p className="text-[11px] text-[#171717] dark:text-white">{adjustments.nutrition}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// 4. Recovery Advice Renderer
const RecoveryAdviceCard = ({ data }) => {
  const recommendations = Array.isArray(data?.recommendations) ? data.recommendations : [];
  const scoreCategory = data?.recoveryScoreCategory || 'Moderate';

  const categoryBadgeVariant =
    scoreCategory === 'Optimal' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' :
    scoreCategory === 'Needs Attention' ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30' :
    'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30';

  return (
    <div className="space-y-4 text-xs font-body" data-testid="ai-recovery-card">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8E6E2] dark:border-[#383838]">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-teal-500/15 dark:bg-teal-500/30 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
            <ShieldCheck size={16} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-[#171717] dark:text-white font-heading">
              CNS Readiness & Recovery Strategy
            </h4>
            <p className="text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3]">Parasympathetic restoration & fatigue load</p>
          </div>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${categoryBadgeVariant}`}>
          {scoreCategory} Status
        </span>
      </div>

      {data.readinessStatus && (
        <div className="p-3 rounded-xl bg-[#FAFAF8] dark:bg-[#1F1F1F] border border-[#E8E6E2] dark:border-[#333333] flex items-center space-x-2.5">
          <Zap size={15} className="text-[#7B6A58] dark:text-[#C5B39E] shrink-0" />
          <span className="font-medium text-xs text-[#171717] dark:text-white">
            {data.readinessStatus}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {data.sleepAdvice && (
          <div className="p-3 rounded-xl border border-[#E8E6E2] dark:border-[#333333] bg-[#FAFAF8] dark:bg-[#1F1F1F] space-y-1">
            <div className="flex items-center space-x-1.5 text-indigo-600 dark:text-indigo-400">
              <Moon size={14} />
              <span className="font-bold text-[11px]">Sleep Optimization</span>
            </div>
            <p className="text-[11px] text-[#404040] dark:text-[#D4D4D4] leading-relaxed">
              {data.sleepAdvice}
            </p>
          </div>
        )}

        {data.nutritionAdvice && (
          <div className="p-3 rounded-xl border border-[#E8E6E2] dark:border-[#333333] bg-[#FAFAF8] dark:bg-[#1F1F1F] space-y-1">
            <div className="flex items-center space-x-1.5 text-teal-600 dark:text-teal-400">
              <Droplets size={14} />
              <span className="font-bold text-[11px]">Hydration & Anti-Inflammatory</span>
            </div>
            <p className="text-[11px] text-[#404040] dark:text-[#D4D4D4] leading-relaxed">
              {data.nutritionAdvice}
            </p>
          </div>
        )}
      </div>

      {recommendations.length > 0 && (
        <div className="space-y-2 pt-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A3A3A3] block">
            Targeted Recovery Modalities
          </span>
          <div className="space-y-1.5">
            {recommendations.map((rec, rIdx) => (
              <div
                key={rIdx}
                className="p-2.5 rounded-lg border border-[#E8E6E2] dark:border-[#333333] bg-[#FAFAF8] dark:bg-[#1F1F1F] flex items-start space-x-2"
              >
                <CheckCircle2 size={14} className="text-teal-500 shrink-0 mt-0.5" />
                <span className="text-xs text-[#171717] dark:text-white">{rec}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// 5. Generic Structured Data Fallback
const GenericStructuredCard = ({ data }) => {
  const [showRaw, setShowRaw] = useState(false);

  if (!data || typeof data !== 'object') {
    return <p className="text-xs text-[#6B6B6B] italic">No structured details available.</p>;
  }

  // If data is an array
  if (Array.isArray(data)) {
    return (
      <div className="space-y-2 text-xs">
        <ul className="list-disc list-inside space-y-1 text-[#171717] dark:text-white">
          {data.map((item, idx) => (
            <li key={idx}>
              {typeof item === 'object' ? JSON.stringify(item) : String(item)}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const entries = Object.entries(data);

  return (
    <div className="space-y-3 text-xs">
      <div className="divide-y divide-[#E8E6E2] dark:divide-[#333333]">
        {entries.map(([key, val], idx) => (
          <div key={idx} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="font-semibold text-xs text-[#7B6A58] dark:text-[#C5B39E] capitalize">
              {key.replace(/([A-Z])/g, ' $1').replace(/_/g, ' ')}
            </span>
            <span className="text-xs text-[#171717] dark:text-white">
              {typeof val === 'object' ? (Array.isArray(val) ? val.join(', ') : JSON.stringify(val)) : String(val)}
            </span>
          </div>
        ))}
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={() => setShowRaw(!showRaw)}
          className="text-[11px] text-[#7B6A58] dark:text-[#C5B39E] hover:underline cursor-pointer flex items-center space-x-1"
        >
          <span>{showRaw ? 'Hide Full Details' : 'View Full Details'}</span>
          {showRaw ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </button>
        {showRaw && (
          <pre className="mt-2 p-3 bg-[#FAFAF8] dark:bg-[#1F1F1F] border border-[#E8E6E2] dark:border-[#333333] rounded-xl overflow-x-auto text-[10px] text-[#171717] dark:text-white">
            {JSON.stringify(data, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
};

// Main AiMessageItem Component
export const AiMessageItem = ({ msg, onActionClick, onRetry }) => {
  const isUser = msg?.sender === 'user';
  const isError = Boolean(msg?.isError);
  const structuredData = msg?.structuredData;

  const renderStructuredContent = () => {
    if (!structuredData) return null;

    let content;
    if (isWorkoutPlan(structuredData)) {
      content = <WorkoutPlanCard data={structuredData} />;
    } else if (isDietPlan(structuredData)) {
      content = <DietPlanCard data={structuredData} />;
    } else if (isProgressAnalysis(structuredData)) {
      content = <ProgressAnalysisCard data={structuredData} />;
    } else if (isRecoveryAdvice(structuredData)) {
      content = <RecoveryAdviceCard data={structuredData} />;
    } else {
      content = <GenericStructuredCard data={structuredData} />;
    }

    return (
      <div className="mt-3.5 p-4 bg-white dark:bg-[#1A1A1A] border border-[#E8E6E2] dark:border-[#333333] rounded-2xl shadow-xs">
        {content}
      </div>
    );
  };

  return (
    <div
      className={`flex space-x-3 ${isUser ? 'justify-end' : 'justify-start'}`}
      data-testid={isUser ? 'chat-message-user' : 'chat-message-ai'}
    >
      {!isUser && (
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 font-heading ${
            isError
              ? 'bg-rose-500 text-white'
              : 'bg-[#171717] dark:bg-white text-[#F7F6F3] dark:text-[#171717]'
          }`}
        >
          {isError ? <AlertTriangle size={15} /> : 'AI'}
        </div>
      )}

      <div
        className={`max-w-2xl w-full p-4 rounded-2xl text-sm leading-relaxed font-body shadow-xs transition-all ${
          isUser
            ? 'bg-[#171717] dark:bg-white text-[#F7F6F3] dark:text-[#171717] rounded-tr-none ml-auto'
            : isError
            ? 'bg-rose-50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-900/50 rounded-tl-none'
            : 'bg-[#F7F6F3] dark:bg-[#262626] text-[#171717] dark:text-white border border-[#E8E6E2] dark:border-[#333333] rounded-tl-none'
        }`}
      >
        {/* Text Body */}
        {msg?.text && (
          <p className="whitespace-pre-wrap leading-relaxed">
            {msg.text}
          </p>
        )}

        {/* Structured Data Content */}
        {renderStructuredContent()}

        {/* Error Retry Option */}
        {isError && (
          <div className="mt-3 pt-2.5 border-t border-rose-200 dark:border-rose-900/50 flex items-center justify-between gap-2">
            <span className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
              We couldn't generate this plan right now. Please try again.
            </span>
            {onRetry && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onRetry(msg)}
                className="text-xs h-7 px-2.5 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/40"
              >
                <RotateCcw size={12} className="mr-1" /> Retry
              </Button>
            )}
          </div>
        )}

        {/* Suggested Quick Actions */}
        {msg?.suggestedActions && Array.isArray(msg.suggestedActions) && msg.suggestedActions.length > 0 && (
          <div className="mt-3.5 pt-3 border-t border-[#E8E6E2] dark:border-[#333333] flex flex-wrap gap-2">
            {msg.suggestedActions.map((action, i) => (
              <button
                key={i}
                type="button"
                onClick={() => onActionClick && onActionClick(action)}
                className="px-3 py-1 bg-white dark:bg-[#333333] border border-[#E8E6E2] dark:border-[#404040] text-[#171717] dark:text-white text-xs font-medium rounded-full hover:bg-[#7B6A58] hover:text-white dark:hover:bg-[#C5B39E] dark:hover:text-[#171717] transition-all cursor-pointer shadow-2xs flex items-center space-x-1"
              >
                <Sparkles size={11} className="text-[#7B6A58] dark:text-[#C5B39E]" />
                <span>{action}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-[#7B6A58] text-white flex items-center justify-center font-bold text-xs shrink-0 font-heading">
          U
        </div>
      )}
    </div>
  );
};

export default AiMessageItem;
