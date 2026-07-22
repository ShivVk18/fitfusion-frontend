import React from 'react';
import { Link } from 'react-router';
import { Button } from '../../components/ui/Button';
import { Sparkles, Dumbbell } from 'lucide-react';

export const DashboardHeader = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E8E6E2] dark:border-[#262626] pb-6">
      <div>
        <span className="text-xs font-semibold text-[#7B6A58] dark:text-[#C5B39E] uppercase tracking-wider font-body">Studio Overview</span>
        <h1 className="text-3xl font-bold text-[#171717] dark:text-white tracking-tight mt-1 font-heading">Personal Fitness Command</h1>
      </div>
      <div className="flex items-center space-x-3">
        <Link to="/ai-coach">
          <Button variant="accent" size="md">
            <Sparkles size={16} /> Ask AI Coach
          </Button>
        </Link>
        <Link to="/workout-logs">
          <Button variant="primary" size="md">
            <Dumbbell size={16} /> Log Workout
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default DashboardHeader;
