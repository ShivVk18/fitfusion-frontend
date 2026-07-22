import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Dumbbell, TrendingUp, Utensils, ShieldCheck } from 'lucide-react';

export const AiGeneratorsPanel = ({ onTrigger }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Autonomous Generators</CardTitle>
        <CardDescription>Instant intelligent synthesis</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button
          variant="secondary"
          size="md"
          className="w-full justify-start text-xs font-semibold"
          onClick={() => onTrigger('workout-plan', 'Workout Plan')}
        >
          <Dumbbell size={16} className="text-[#7B6A58]" /> Generate Workout Plan
        </Button>

        <Button
          variant="secondary"
          size="md"
          className="w-full justify-start text-xs font-semibold"
          onClick={() => onTrigger('progress-analysis', 'Progress Analysis')}
        >
          <TrendingUp size={16} className="text-[#7B6A58]" /> Analyze Fitness Progress
        </Button>

        <Button
          variant="secondary"
          size="md"
          className="w-full justify-start text-xs font-semibold"
          onClick={() => onTrigger('diet-plan', 'Diet Plan')}
        >
          <Utensils size={16} className="text-[#7B6A58]" /> Generate Meal Plan
        </Button>

        <Button
          variant="secondary"
          size="md"
          className="w-full justify-start text-xs font-semibold"
          onClick={() => onTrigger('recovery-advice', 'Recovery Advice')}
        >
          <ShieldCheck size={16} className="text-[#7B6A58]" /> Get Recovery Advice
        </Button>
      </CardContent>
    </Card>
  );
};

export default AiGeneratorsPanel;
