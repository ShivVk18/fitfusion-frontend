import React, { useEffect, useState } from 'react';
import api from '../lib/axios';
import { Skeleton } from '../components/ui/Skeleton';
import DashboardHeader from '../features/dashboard/DashboardHeader';
import AiDigestHero from '../features/dashboard/AiDigestHero';
import DashboardStatsGrid from '../features/dashboard/DashboardStatsGrid';
import TodaysWorkoutFocusCard from '../features/dashboard/TodaysWorkoutFocusCard';
import ActiveProtocolWidget from '../features/dashboard/ActiveProtocolWidget';
import QuickLogWidget from '../features/dashboard/QuickLogWidget';

export const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/dashboard');
      if (res.data.success) {
        setData(res.data.data);
      }
    } catch (err) {
      setError('Failed to load dashboard metrics.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-44 w-full rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
        </div>
      </div>
    );
  }

  const {
    currentWorkoutPlan,
    todaysWorkout,
    workoutCompletionPercentage = 0,
    weeklyWorkouts = 0,
    currentStreak = 0,
    weightProgress = {},
    recoveryScore = 85,
    aiRecommendations = [],
    calories = '2200',
    proteinIntake = '150g',
  } = data || {};

  return (
    <div className="space-y-8 font-body">
      <DashboardHeader />

      <AiDigestHero
        recommendation={aiRecommendations[0]}
        currentStreak={currentStreak}
        recoveryScore={recoveryScore}
      />

      <DashboardStatsGrid
        weeklyWorkouts={weeklyWorkouts}
        workoutCompletionPercentage={workoutCompletionPercentage}
        weightProgress={weightProgress}
        recoveryScore={recoveryScore}
        calories={calories}
        proteinIntake={proteinIntake}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <TodaysWorkoutFocusCard todaysWorkout={todaysWorkout} />

        <div className="space-y-6">
          <ActiveProtocolWidget currentWorkoutPlan={currentWorkoutPlan} />
          <QuickLogWidget />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
