import React from 'react';
import { Link } from 'react-router';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/Badge';
import { ArrowUpRight } from 'lucide-react';

export const TodaysWorkoutFocusCard = ({ todaysWorkout }) => {
  return (
    <Card className="lg:col-span-2 space-y-6">
      <div className="flex items-center justify-between border-b border-[#E8E6E2] dark:border-[#262626] pb-4">
        <div>
          <span className="text-xs font-semibold text-[#7B6A58] dark:text-[#C5B39E] uppercase tracking-wider font-body">Scheduled Training</span>
          <h2 className="text-xl font-bold text-[#171717] dark:text-white mt-0.5 font-heading">
            {todaysWorkout?.day || 'Rest / Active Recovery'}
          </h2>
        </div>
        <Badge variant="secondary">{todaysWorkout?.focus || 'Recovery'}</Badge>
      </div>

      {todaysWorkout && todaysWorkout.exercises && todaysWorkout.exercises.length > 0 ? (
        <div className="space-y-3">
          {todaysWorkout.exercises.map((ex, idx) => (
            <div key={idx} className="flex items-center justify-between p-3.5 bg-[#F7F6F3] dark:bg-[#262626] rounded-xl text-sm border border-[#E8E6E2]/60 dark:border-[#333333]">
              <div className="flex items-center space-x-3">
                <span className="w-6 h-6 rounded-full bg-white dark:bg-[#333333] border border-[#E8E6E2] dark:border-[#404040] text-[#171717] dark:text-white flex items-center justify-center text-xs font-bold font-heading">
                  {idx + 1}
                </span>
                <span className="font-bold text-[#171717] dark:text-white font-body">{ex.name}</span>
              </div>
              <div className="flex items-center space-x-4 text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                <span>{ex.sets} Sets × {ex.reps} Reps</span>
                <span className="text-[#7B6A58] dark:text-[#C5B39E] font-semibold">{ex.rest} Rest</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] italic font-body">No active exercises scheduled for today.</p>
      )}

      <div className="pt-2 flex items-center justify-between border-t border-[#E8E6E2] dark:border-[#262626] pt-4">
        <Link to="/workout-plan" className="text-xs font-bold text-[#171717] dark:text-white hover:underline flex items-center space-x-1 font-heading">
          <span>View Full Multi-Day Split</span>
          <ArrowUpRight size={14} />
        </Link>
        <Link to="/workout-logs">
          <Button variant="primary" size="sm">Log Progress</Button>
        </Link>
      </div>
    </Card>
  );
};

export default TodaysWorkoutFocusCard;
