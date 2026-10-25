import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Dumbbell, TrendingUp, Utensils, ShieldCheck, Loader2 } from 'lucide-react';

export const AiGeneratorsPanel = ({ onTrigger, disabled = false, loading = false, activeAction = null }) => {
  const generators = [
    {
      endpoint: 'workout-plan',
      label: 'Workout Plan',
      buttonText: 'Generate Workout Plan',
      icon: Dumbbell,
      desc: 'Balanced periodized training split',
    },
    {
      endpoint: 'progress-analysis',
      label: 'Fitness Progress',
      buttonText: 'Analyze Fitness Progress',
      icon: TrendingUp,
      desc: 'Plateau audit & volume adjustments',
    },
    {
      endpoint: 'diet-plan',
      label: 'Meal Plan',
      buttonText: 'Generate Meal Plan',
      icon: Utensils,
      desc: 'Personalized daily nutrition & macros',
    },
    {
      endpoint: 'recovery-advice',
      label: 'Recovery Advice',
      buttonText: 'Get Recovery Advice',
      icon: ShieldCheck,
      desc: 'Sleep and recovery recommendations',
    },
  ];

  return (
    <Card className="h-fit">
      <CardHeader className="pb-3">
        <CardTitle className="text-base sm:text-lg">Quick Actions</CardTitle>
        <CardDescription className="text-xs">Instant plans & insights</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2.5">
        {generators.map((gen) => {
          const Icon = gen.icon;
          const isThisLoading = loading && activeAction === gen.endpoint;

          return (
            <Button
              key={gen.endpoint}
              variant="secondary"
              size="md"
              className="w-full justify-start text-xs font-semibold h-auto py-2.5 px-3 relative"
              disabled={disabled || loading}
              onClick={() => onTrigger(gen.endpoint, gen.label)}
            >
              {isThisLoading ? (
                <Loader2 size={16} className="text-[#7B6A58] dark:text-[#C5B39E] animate-spin shrink-0 mr-2" />
              ) : (
                <Icon size={16} className="text-[#7B6A58] dark:text-[#C5B39E] shrink-0 mr-2" />
              )}
              <div className="flex flex-col items-start text-left">
                <span>{gen.buttonText}</span>
                <span className="text-[10px] text-[#6B6B6B] dark:text-[#A3A3A3] font-normal hidden sm:inline">
                  {gen.desc}
                </span>
              </div>
            </Button>
          );
        })}

        {disabled && (
          <p className="text-[11px] text-[#8C6A66] dark:text-[#C5B39E] text-center pt-2 italic">
            Complete your profile to activate quick actions.
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default AiGeneratorsPanel;
