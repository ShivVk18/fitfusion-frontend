import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import api from '../lib/axios';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { getFriendlyErrorMessage } from '../lib/utils';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/Badge';
import { Sparkles, Dumbbell, Trash2, Calendar, Clock, RotateCw, AlertTriangle, UserCheck } from 'lucide-react';

export const WorkoutPlan = () => {
  const { user } = useAuth();
  const { showToast, showConfirm } = useToast();
  const [plans, setPlans] = useState([]);
  const [activePlan, setActivePlan] = useState(null);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [daysPerWeek, setDaysPerWeek] = useState(4);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await api.get('/workout');
      if (res.data.success) {
        const list = res.data.data;
        setPlans(list);
        if (list.length > 0) setActivePlan(list[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAI = async () => {
    if (!user?.isProfileSetup) {
      showToast('Please complete your profile biometrics before generating workout plans.', 'warning');
      return;
    }

    setGenerating(true);
    try {
      const res = await api.post('/workout/generate', { DaysPerWeek: Number(daysPerWeek) });
      if (res.data.success) {
        const newPlan = res.data.data;
        setPlans([newPlan, ...plans]);
        setActivePlan(newPlan);
        setSelectedDayIndex(0);
        showToast('Your personalized workout plan is ready!', 'success');
      }
    } catch (err) {
      showToast(getFriendlyErrorMessage(err, "We couldn't generate your workout plan right now. Please try again."), 'error');
    } finally {
      setGenerating(false);
    }
  };

  const handleDeletePlan = (planId) => {
    showConfirm({
      title: 'Delete Workout Protocol',
      message: 'Are you sure you want to delete this workout split?',
      confirmText: 'Delete Protocol',
      onConfirm: async () => {
        try {
          await api.delete(`/workout/${planId}`);
          const remaining = plans.filter((p) => p.id !== planId);
          setPlans(remaining);
          setActivePlan(remaining[0] || null);
          showToast('Workout plan deleted.', 'info');
        } catch (err) {
          showToast('Failed to delete workout plan.', 'error');
        }
      },
    });
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-[#6B6B6B]">Loading workout protocols...</div>;
  }

  const currentDay = activePlan?.days?.[selectedDayIndex];

  return (
    <div className="space-y-8 font-body">
      {/* Profile Setup Protection Warning Banner */}
      {!user?.isProfileSetup && (
        <div className="p-4 bg-[#8C6A66]/10 border border-[#8C6A66]/30 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-xs text-[#171717] dark:text-white">
            <div className="w-8 h-8 rounded-xl bg-[#8C6A66] text-white flex items-center justify-center shrink-0">
              <AlertTriangle size={18} />
            </div>
            <div>
              <p className="font-bold text-sm text-[#8C6A66] font-heading">Profile Setup Required</p>
              <p className="text-[#6B6B6B] dark:text-[#A3A3A3]">Complete your age, weight, height, and training goals in your Profile before generating workout plans.</p>
            </div>
          </div>
          <Link to="/profile">
            <Button variant="accent" size="sm">
              <UserCheck size={16} /> Complete Profile Now
            </Button>
          </Link>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E8E6E2] dark:border-[#262626] pb-6">
        <div>
          <span className="text-xs font-semibold text-[#7B6A58] dark:text-[#C5B39E] uppercase tracking-wider font-body">Training Architecture</span>
          <h1 className="text-3xl font-bold text-[#171717] dark:text-white tracking-tight mt-1 font-heading">Multi-Day Workout Splits</h1>
        </div>

        <div className="flex items-center space-x-3 bg-white dark:bg-[#171717] p-2 border border-[#E8E6E2] dark:border-[#262626] rounded-xl">
          <label className="text-xs font-semibold text-[#6B6B6B] dark:text-[#A3A3A3] pl-2">Days / Week:</label>
          <select
            value={daysPerWeek}
            onChange={(e) => setDaysPerWeek(e.target.value)}
            disabled={!user?.isProfileSetup}
            className="text-xs font-bold text-[#171717] dark:text-white bg-transparent focus:outline-none pr-2 font-body disabled:opacity-50 [&>option]:bg-white [&>option]:dark:bg-[#171717] [&>option]:text-[#171717] [&>option]:dark:text-white"
          >
            <option value={3}>3 Days (Full Body)</option>
            <option value={4}>4 Days (Upper / Lower)</option>
            <option value={5}>5 Days (Push Pull Legs Split)</option>
            <option value={6}>6 Days (PPL High Volume)</option>
          </select>
          <Button
            variant="accent"
            size="sm"
            onClick={handleGenerateAI}
            isLoading={generating}
            disabled={!user?.isProfileSetup}
            title={!user?.isProfileSetup ? 'Set up profile first' : ''}
          >
            <Sparkles size={14} /> Generate Workout Plan
          </Button>
        </div>
      </div>

      {activePlan ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Column: Plan selector & details */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-[#6B6B6B] dark:text-[#A3A3A3] uppercase tracking-wider font-heading">Available Protocols</h3>
            <div className="space-y-2">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => {
                    setActivePlan(plan);
                    setSelectedDayIndex(0);
                  }}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    activePlan.id === plan.id
                      ? 'bg-[#171717] dark:bg-white text-[#F7F6F3] dark:text-[#171717] border-[#171717] dark:border-white shadow-xs'
                      : 'bg-white dark:bg-[#171717] text-[#171717] dark:text-white border-[#E8E6E2] dark:border-[#262626] hover:border-[#D6D3D1] dark:hover:border-[#404040]'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-sm truncate font-heading">{plan.planName}</h4>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeletePlan(plan.id);
                      }}
                      className="text-red-400 hover:text-red-600 p-1"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="flex items-center space-x-2 text-[11px] opacity-80 font-body">
                    <span>{plan.splitType}</span>
                    <span>•</span>
                    <span>{plan.days?.length || 0} Days</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 3 columns: Interactive Multi-Day Workout Viewer */}
          <div className="lg:col-span-3 space-y-6">
            <Card>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#E8E6E2] dark:border-[#262626] gap-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="accent">{activePlan.splitType}</Badge>
                    <Badge variant="outline">{activePlan.duration || '4 Weeks'}</Badge>
                  </div>
                  <h2 className="text-2xl font-bold text-[#171717] dark:text-white tracking-tight mt-2 font-heading">{activePlan.planName}</h2>
                </div>
              </div>

              {/* Day Tabs */}
              {activePlan.days && activePlan.days.length > 0 && (
                <div className="flex space-x-2 border-b border-[#E8E6E2] dark:border-[#262626] pt-4 overflow-x-auto pb-px">
                  {activePlan.days.map((dayObj, idx) => (
                    <button
                      key={dayObj.id || idx}
                      onClick={() => setSelectedDayIndex(idx)}
                      className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all whitespace-nowrap -mb-px font-heading ${
                        selectedDayIndex === idx
                          ? 'bg-[#F7F6F3] dark:bg-[#262626] text-[#171717] dark:text-white border-t-2 border-x border-[#E8E6E2] dark:border-[#333333] border-t-[#7B6A58] dark:border-t-[#C5B39E]'
                          : 'text-[#6B6B6B] dark:text-[#A3A3A3] hover:text-[#171717] dark:hover:text-white'
                      }`}
                    >
                      {dayObj.day}
                    </button>
                  ))}
                </div>
              )}

              {/* Exercises for selected day */}
              {currentDay ? (
                <div className="pt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Session Target Focus</span>
                      <h3 className="text-lg font-bold text-[#171717] dark:text-white font-heading">{currentDay.focus}</h3>
                    </div>
                    <span className="text-xs text-[#7B6A58] dark:text-[#C5B39E] font-semibold font-body">
                      {currentDay.exercises?.length || 0} Movements
                    </span>
                  </div>

                  <div className="space-y-3">
                    {currentDay.exercises?.map((ex, idx) => (
                      <div
                        key={ex.id || idx}
                        className="p-4 bg-[#F7F6F3] dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] rounded-xl flex items-center justify-between text-sm"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="w-7 h-7 rounded-lg bg-white dark:bg-[#333333] border border-[#E8E6E2] dark:border-[#404040] text-[#171717] dark:text-white font-bold text-xs flex items-center justify-center font-heading">
                            {idx + 1}
                          </span>
                          <div>
                            <p className="font-bold text-[#171717] dark:text-white font-heading">{ex.name}</p>
                            <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] font-body">Hypertrophy protocol</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-6 text-xs text-[#171717] dark:text-white font-body">
                          <div className="text-right">
                            <span className="block text-[10px] text-[#6B6B6B] dark:text-[#A3A3A3] uppercase font-semibold">Volume</span>
                            <span className="font-bold">{ex.sets} Sets × {ex.reps} Reps</span>
                          </div>
                          <div className="text-right">
                            <span className="block text-[10px] text-[#6B6B6B] dark:text-[#A3A3A3] uppercase font-semibold">Rest</span>
                            <span className="font-semibold text-[#7B6A58] dark:text-[#C5B39E]">{ex.rest}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="p-8 text-center text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Select a day to view exercises.</p>
              )}
            </Card>
          </div>
        </div>
      ) : (
        <Card className="text-center p-12 space-y-4">
          <Dumbbell size={36} className="mx-auto text-[#7B6A58] dark:text-[#C5B39E]" />
          <h3 className="text-xl font-bold text-[#171717] dark:text-white font-heading">No Active Workout Protocol</h3>
          <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] max-w-sm mx-auto font-body">
            Generate a personalized training program tailored to your goals and schedule.
          </p>
          <Button
            variant="accent"
            size="md"
            onClick={handleGenerateAI}
            isLoading={generating}
            disabled={!user?.isProfileSetup}
          >
            <Sparkles size={16} /> Generate Workout Plan
          </Button>
        </Card>
      )}
    </div>
  );
};

export default WorkoutPlan;
