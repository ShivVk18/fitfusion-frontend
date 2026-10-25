import React, { useEffect, useState } from 'react';
import api from '../lib/axios';
import { useToast } from '../contexts/ToastContext';
import { getFriendlyErrorMessage } from '../lib/utils';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { Moon, ShieldCheck, Droplets, Zap, Smile, HeartPulse, Plus } from 'lucide-react';

export const RecoveryPage = () => {
  const { showToast } = useToast();
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [sleepHours, setSleepHours] = useState(8);
  const [soreness, setSoreness] = useState(3);
  const [fatigue, setFatigue] = useState(3);
  const [stress, setStress] = useState(3);
  const [hydration, setHydration] = useState(2.5);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchRecovery();
  }, []);

  const fetchRecovery = async () => {
    try {
      const [histRes, statsRes] = await Promise.all([
        api.get('/recovery'),
        api.get('/recovery/stats'),
      ]);

      if (histRes.data.success) setHistory(histRes.data.data);
      if (statsRes.data.success) setStats(statsRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogRecovery = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await api.post('/recovery', {
        sleepHours,
        soreness,
        fatigue,
        stress,
        hydration,
        date,
      });

      if (res.data.success) {
        setIsModalOpen(false);
        fetchRecovery();
        showToast('Daily recovery metrics logged!', 'success');
      }
    } catch (err) {
      showToast(getFriendlyErrorMessage(err, 'We couldn\'t log your recovery metrics. Please try again.'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-[#6B6B6B]">Loading recovery statistics...</div>;
  }

  const latestScore = stats?.latestScore || 85;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E5E4] dark:border-[#262626] pb-6">
        <div>
          <span className="text-xs font-semibold text-[#8A7356] dark:text-[#C5B39E] uppercase tracking-wider">CNS & Physical Readiness</span>
          <h1 className="text-3xl font-extrabold text-[#111111] dark:text-white tracking-tight mt-1">Recovery & Sleep Tracker</h1>
        </div>
        <Button variant="primary" size="md" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} /> Log Recovery Entry
        </Button>
      </div>

      {/* Recovery Readiness Hero */}
      <div className="bg-white dark:bg-[#171717] border border-[#E7E5E4] dark:border-[#262626] p-8 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
        <div className="space-y-3 max-w-xl">
          <div className="flex items-center space-x-2">
            <Badge variant={latestScore >= 75 ? 'success' : 'warning'}>
              {stats?.status || 'Optimal'}
            </Badge>
            <span className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Daily Readiness Index</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#111111] dark:text-white tracking-tight">
            Readiness Score: {latestScore} / 100
          </h2>
          <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] leading-relaxed">
            {stats?.recommendation || 'Your sleep and hydration levels indicate high physical readiness.'}
          </p>
        </div>

        <div className="w-full md:w-64 space-y-2 bg-[#F5F4F1] dark:bg-[#262626] p-4 rounded-xl border border-[#E7E5E4] dark:border-[#333333]">
          <div className="flex justify-between text-xs font-bold text-[#111111] dark:text-white">
            <span>Average Sleep</span>
            <span>{stats?.avgSleep || 7.5} Hours</span>
          </div>
          <Progress value={(stats?.avgSleep / 10) * 100} barClassName="bg-[#8A7356] dark:bg-[#9A846E]" />
        </div>
      </div>

      {/* History Log */}
      <Card>
        <CardHeader>
          <CardTitle>Recovery History</CardTitle>
          <CardDescription>Daily sleep, stress, and fatigue entries</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {history.length > 0 ? (
            history.map((rec) => (
              <div key={rec.id} className="p-4 bg-[#F5F4F1] dark:bg-[#262626] border border-[#E7E5E4] dark:border-[#333333] rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-[#111111] dark:bg-white text-white dark:text-[#111111] flex items-center justify-center font-bold text-xs">
                    <Moon size={14} />
                  </div>
                  <div>
                    <p className="font-bold text-[#111111] dark:text-white">{rec.date}</p>
                    <p className="text-[#6B6B6B] dark:text-[#A3A3A3]">{rec.sleepHours}h Sleep • {rec.hydration}L Hydration</p>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="text-right hidden sm:block">
                    <span className="text-[#6B6B6B] dark:text-[#A3A3A3] block">Fatigue: {rec.fatigue}/10</span>
                    <span className="text-[#6B6B6B] dark:text-[#A3A3A3] block">Soreness: {rec.soreness}/10</span>
                  </div>
                  <Badge variant="accent">{rec.recoveryScore}% Score</Badge>
                </div>
              </div>
            ))
          ) : (
            <p className="p-6 text-center text-xs text-[#6B6B6B]">No recovery logs submitted yet.</p>
          )}
        </CardContent>
      </Card>

      {/* Log Recovery Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Log Daily Recovery Metrics">
        <form onSubmit={handleLogRecovery} className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-semibold text-[#111111] dark:text-white mb-1">
              <span>Sleep Duration (Hours)</span>
              <span>{sleepHours} hrs</span>
            </div>
            <input
              type="range"
              min="3"
              max="12"
              step="0.5"
              value={sleepHours}
              onChange={(e) => setSleepHours(e.target.value)}
              className="w-full accent-[#8A7356] dark:accent-[#C5B39E] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-[#111111] dark:text-white mb-1">
              <span>Muscle Soreness (1-10)</span>
              <span>{soreness} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={soreness}
              onChange={(e) => setSoreness(e.target.value)}
              className="w-full accent-[#8A7356] dark:accent-[#C5B39E] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-[#111111] dark:text-white mb-1">
              <span>Fatigue Level (1-10)</span>
              <span>{fatigue} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={fatigue}
              onChange={(e) => setFatigue(e.target.value)}
              className="w-full accent-[#8A7356] dark:accent-[#C5B39E] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-[#111111] dark:text-white mb-1">
              <span>Mental Stress (1-10)</span>
              <span>{stress} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={stress}
              onChange={(e) => setStress(e.target.value)}
              className="w-full accent-[#8A7356] dark:accent-[#C5B39E] cursor-pointer"
            />
          </div>

          <div>
            <Input
              label="Daily Hydration (Liters)"
              type="number"
              step="0.5"
              value={hydration}
              onChange={(e) => setHydration(e.target.value)}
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

          <div className="pt-2 flex justify-end space-x-2">
            <Button variant="secondary" size="md" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" size="md" isLoading={submitting}>Calculate & Save</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default RecoveryPage;
