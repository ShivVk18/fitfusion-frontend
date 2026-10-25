import React, { useEffect, useState } from 'react';
import api from '../lib/axios';
import { useToast } from '../contexts/ToastContext';
import { getFriendlyErrorMessage } from '../lib/utils';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { TrendingUp, Plus, AlertTriangle, ShieldCheck, Activity, LineChart as LineChartIcon } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const ProgressPage = () => {
  const { showToast } = useToast();
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [weight, setWeight] = useState('');
  const [bodyFat, setBodyFat] = useState('');
  const [chest, setChest] = useState('');
  const [waist, setWaist] = useState('');
  const [biceps, setBiceps] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const [histRes, statsRes] = await Promise.all([
        api.get('/progress'),
        api.get('/progress/stats'),
      ]);

      if (histRes.data.success) setHistory(histRes.data.data);
      if (statsRes.data.success) setStats(statsRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProgress = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await api.post('/progress', {
        weight,
        body_fat: bodyFat,
        chest,
        waist,
        biceps,
        date,
      });

      if (res.data.success) {
        setIsModalOpen(false);
        setWeight('');
        fetchProgress();
        showToast('Body measurement entry logged successfully!', 'success');
      }
    } catch (err) {
      showToast(getFriendlyErrorMessage(err, "We couldn't save your progress entry. Please try again."), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-[#6B6B6B]">Loading progress metrics...</div>;
  }

  // Chart data sorted ascending
  const chartData = [...history]
    .reverse()
    .map((p) => ({ date: p.date, weight: parseFloat(p.weight) || 0 }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E5E4] dark:border-[#262626] pb-6">
        <div>
          <span className="text-xs font-semibold text-[#8A7356] dark:text-[#C5B39E] uppercase tracking-wider">Metrics & Analytics</span>
          <h1 className="text-3xl font-extrabold text-[#111111] dark:text-white tracking-tight mt-1">Body Progress & Plateau Detection</h1>
        </div>
        <Button variant="primary" size="md" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} /> Add Progress Entry
        </Button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardDescription className="uppercase tracking-wider">Weight Velocity</CardDescription>
          <CardTitle className="text-2xl font-extrabold mt-1">{stats?.weightTrend || 'Stable'}</CardTitle>
          <p className="text-xs text-[#6B6B6B] mt-2">Rate: {stats?.weeklyChange || 0} kg / week</p>
        </Card>

        <Card>
          <CardDescription className="uppercase tracking-wider">Plateau State</CardDescription>
          <div className="mt-1 flex items-center space-x-2">
            <CardTitle className="text-2xl font-extrabold">
              {stats?.plateau ? 'Stalled' : 'Active Growth'}
            </CardTitle>
          </div>
          <p className="text-xs text-[#6B6B6B] mt-2">
            {stats?.plateau ? 'Minimal weight variation detected over recent entries.' : 'Progressing smoothly.'}
          </p>
        </Card>

        <Card>
          <CardDescription className="uppercase tracking-wider">Chest Measurement</CardDescription>
          <CardTitle className="text-2xl font-extrabold mt-1">
            {stats?.strengthAnalysis?.chestTrend || 'Stable'}
          </CardTitle>
          <p className="text-xs text-[#6B6B6B] mt-2">Upper body muscle hypertrophy</p>
        </Card>

        <Card>
          <CardDescription className="uppercase tracking-wider">Arm Circumference</CardDescription>
          <CardTitle className="text-2xl font-extrabold mt-1">
            {stats?.strengthAnalysis?.bicepsTrend || 'Stable'}
          </CardTitle>
          <p className="text-xs text-[#6B6B6B] mt-2">Bicep peak progress trend</p>
        </Card>
      </div>

      {/* Plateau Warning Alert if applicable */}
      {stats?.plateau && (
        <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 rounded-xl text-amber-900 dark:text-amber-200 text-xs flex items-start space-x-3">
          <AlertTriangle size={18} className="text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-sm">Plateau Warning Triggered</h4>
            <p className="mt-0.5 text-amber-800 dark:text-amber-300">
              Weight measurements have stayed within a 0.5kg band over recent logs. Consider requesting a progress adjustment to update your nutrition or training plan.
            </p>
          </div>
        </div>
      )}

      {/* Visual Recharts Weight Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Weight Progress Trajectory</CardTitle>
          <CardDescription>Historical body mass curve in kg</CardDescription>
        </CardHeader>
        <CardContent>
          {chartData.length > 0 ? (
            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} domain={['dataMin - 2', 'dataMax + 2']} />
                  <Tooltip
                    contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', color: 'var(--foreground)', borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Line type="monotone" dataKey="weight" stroke="#8A7356" strokeWidth={2.5} dot={{ fill: '#8A7356', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="p-8 text-center text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Add progress entries to visualize weight trends.</p>
          )}
        </CardContent>
      </Card>

      {/* Add Progress Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Log Physical Measurements">
        <form onSubmit={handleAddProgress} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Input
                label="Weight (kg)"
                type="text"
                required
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="75.5"
              />
            </div>
            <div>
              <Input
                label="Body Fat %"
                type="text"
                value={bodyFat}
                onChange={(e) => setBodyFat(e.target.value)}
                placeholder="15.0"
              />
            </div>
            <div>
              <Input
                label="Chest (inches)"
                type="text"
                value={chest}
                onChange={(e) => setChest(e.target.value)}
                placeholder="40"
              />
            </div>
            <div>
              <Input
                label="Waist (inches)"
                type="text"
                value={waist}
                onChange={(e) => setWaist(e.target.value)}
                placeholder="32"
              />
            </div>
            <div>
              <Input
                label="Biceps (inches)"
                type="text"
                value={biceps}
                onChange={(e) => setBiceps(e.target.value)}
                placeholder="15"
              />
            </div>
            <div>
              <Input
                label="Date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end space-x-2">
            <Button variant="secondary" size="md" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" size="md" isLoading={submitting}>Save Entry</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProgressPage;
