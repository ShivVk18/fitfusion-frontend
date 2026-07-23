import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/card';
import { Progress } from '../../components/ui/Progress';
import { Badge } from '../../components/ui/Badge';

export const DashboardStatsGrid = ({
  weeklyWorkouts = 0,
  workoutCompletionPercentage = 0,
  weightProgress = {},
  recoveryScore = 85,
  calories = '2200',
  proteinIntake = '150g',
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="flex flex-col justify-between">
        <CardHeader className="mb-2">
          <CardDescription className="uppercase tracking-wider">Weekly Volume</CardDescription>
          <CardTitle className="text-3xl font-bold font-heading">{weeklyWorkouts} Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-[#6B6B6B] dark:text-[#A3A3A3]">
              <span>Target Completion</span>
              <span>{workoutCompletionPercentage}%</span>
            </div>
            <Progress value={workoutCompletionPercentage} />
          </div>
        </CardContent>
      </Card>

      <Card className="flex flex-col justify-between">
        <CardHeader className="mb-2">
          <CardDescription className="uppercase tracking-wider">Weight Metric</CardDescription>
          <CardTitle className="text-3xl font-bold font-heading">{weightProgress.current || '--'} kg</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
            <span>Start: {weightProgress.start || '--'} kg</span>
            <Badge variant="accent">{weightProgress.trend || 'Stable'}</Badge>
          </div>
        </CardContent>
      </Card>

      <Card className="flex flex-col justify-between">
        <CardHeader className="mb-2">
          <CardDescription className="uppercase tracking-wider">Recovery Index</CardDescription>
          <CardTitle className="text-3xl font-bold font-heading">{recoveryScore} / 100</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-[#6B6B6B] dark:text-[#A3A3A3]">
              <span>State</span>
              <span className="text-[#7B6A58] dark:text-[#C5B39E] font-bold">
                {recoveryScore >= 80 ? 'Optimal' : recoveryScore >= 60 ? 'Moderate' : 'Fatigued'}
              </span>
            </div>
            <Progress value={recoveryScore} barClassName="bg-[#7B6A58] dark:bg-[#9A846E]" />
          </div>
        </CardContent>
      </Card>

      <Card className="flex flex-col justify-between">
        <CardHeader className="mb-2">
          <CardDescription className="uppercase tracking-wider">Daily Nutrition</CardDescription>
          <CardTitle className="text-3xl font-bold font-heading">{calories} kcal</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
            <span>Protein Target</span>
            <span className="font-bold text-[#171717] dark:text-white">{proteinIntake}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardStatsGrid;
