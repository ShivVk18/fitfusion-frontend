import React, { useEffect, useState } from 'react';
import api from '../lib/axios';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/Badge';
import { Tabs } from '../components/ui/Tabs';
import { BarChart3, TrendingUp, Dumbbell, ShieldCheck, Activity } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export const AnalyticsPage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [workouts, setWorkouts] = useState(null);
  const [progress, setProgress] = useState(null);
  const [recovery, setRecovery] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [ovRes, wkRes, prRes, rcRes] = await Promise.all([
        api.get('/analytics/overview'),
        api.get('/analytics/workouts'),
        api.get('/analytics/progress'),
        api.get('/analytics/recovery'),
      ]);

      if (ovRes.data.success) setOverview(ovRes.data.data);
      if (wkRes.data.success) setWorkouts(wkRes.data.data);
      if (prRes.data.success) setProgress(prRes.data.data);
      if (rcRes.data.success) setRecovery(rcRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-[#6B6B6B]">Loading analytics charts...</div>;
  }

  const tabs = [
    { id: 'overview', label: 'Overall Summary' },
    { id: 'workouts', label: 'Workout Volume' },
    { id: 'progress', label: 'Body Metrics' },
    { id: 'recovery', label: 'Recovery Trends' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E5E4] dark:border-[#262626] pb-6">
        <div>
          <span className="text-xs font-semibold text-[#8A7356] dark:text-[#C5B39E] uppercase tracking-wider">Performance Intelligence</span>
          <h1 className="text-3xl font-extrabold text-[#111111] dark:text-white tracking-tight mt-1">Data & Analytics Studio</h1>
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardDescription className="uppercase tracking-wider">Total Completed Workouts</CardDescription>
              <CardTitle className="text-3xl font-extrabold mt-1">{overview?.totalWorkoutsCompleted || 0}</CardTitle>
            </Card>
            <Card>
              <CardDescription className="uppercase tracking-wider">Active Protocols</CardDescription>
              <CardTitle className="text-3xl font-extrabold mt-1">{overview?.activePlansCount || 0}</CardTitle>
            </Card>
            <Card>
              <CardDescription className="uppercase tracking-wider">Daily Calorie Target</CardDescription>
              <CardTitle className="text-3xl font-extrabold mt-1">{overview?.nutritionTargets?.calories || 2200} kcal</CardTitle>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Weight Curve Trend</CardTitle>
              <CardDescription>Body mass progress timeline</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={overview?.weightHistory || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} />
                    <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} domain={['dataMin - 2', 'dataMax + 2']} />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', color: 'var(--foreground)', borderRadius: '8px', fontSize: '12px' }} />
                    <Area type="monotone" dataKey="weight" stroke="#8A7356" fill="#8A7356" fillOpacity={0.15} strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'workouts' && (
        <Card>
          <CardHeader>
            <CardTitle>Training Volume & Workload</CardTitle>
            <CardDescription>Calculated volume (Sets × Reps × Weight) per session</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={workouts?.volumeTrend || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', color: 'var(--foreground)', borderRadius: '8px', fontSize: '12px' }} />
                  <Bar dataKey="volume" fill="var(--foreground)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'progress' && (
        <Card>
          <CardHeader>
            <CardTitle>Body Measurements Trajectory</CardTitle>
            <CardDescription>Chest, waist, and bicep circumference progression</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={progress?.measurementsChart || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', color: 'var(--foreground)', borderRadius: '8px', fontSize: '12px' }} />
                  <Line type="monotone" dataKey="chest" name="Chest (in)" stroke="var(--foreground)" strokeWidth={2} />
                  <Line type="monotone" dataKey="biceps" name="Biceps (in)" stroke="#8A7356" strokeWidth={2} />
                  <Line type="monotone" dataKey="waist" name="Waist (in)" stroke="var(--muted-foreground)" strokeDasharray="5 5" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'recovery' && (
        <Card>
          <CardHeader>
            <CardTitle>Recovery Index Trend</CardTitle>
            <CardDescription>Daily readiness score (0-100)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={recovery?.recoveryTrend || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', color: 'var(--foreground)', borderRadius: '8px', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="score" name="Recovery Score" stroke="#8A7356" fill="#8A7356" fillOpacity={0.2} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AnalyticsPage;
