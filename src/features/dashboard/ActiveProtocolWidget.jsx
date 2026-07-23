import React from 'react';
import { Link } from 'react-router';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';

export const ActiveProtocolWidget = ({ currentWorkoutPlan }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Workout Protocol</CardTitle>
        <CardDescription>
          {currentWorkoutPlan?.planName || 'No Active Plan Generated'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center text-xs text-[#6B6B6B] dark:text-[#A3A3A3] border-b border-[#E8E6E2] dark:border-[#262626] pb-2 font-body">
          <span>Split Architecture</span>
          <span className="font-bold text-[#171717] dark:text-white">{currentWorkoutPlan?.splitType || 'Custom'}</span>
        </div>
        <div className="flex justify-between items-center text-xs text-[#6B6B6B] dark:text-[#A3A3A3] border-b border-[#E8E6E2] dark:border-[#262626] pb-2 font-body">
          <span>Duration</span>
          <span className="font-bold text-[#171717] dark:text-white">{currentWorkoutPlan?.duration || '4 weeks'}</span>
        </div>
        <Link to="/workout-plan">
          <Button variant="secondary" size="md" className="w-full mt-2">
            Generate / Update Plan
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default ActiveProtocolWidget;
