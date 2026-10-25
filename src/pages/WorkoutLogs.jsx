import React, { useEffect, useState } from 'react';
import api from '../lib/axios';
import { useToast } from '../contexts/ToastContext';
import { getFriendlyErrorMessage } from '../lib/utils';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { ClipboardList, Plus, Trash2, Calendar, Clock, PlusCircle } from 'lucide-react';

export const WorkoutLogs = () => {
  const { showToast, showConfirm } = useToast();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [duration, setDuration] = useState('60');
  const [notes, setNotes] = useState('');
  const [exercises, setExercises] = useState([
    { name: 'Barbell Bench Press', sets: 4, reps: 10, weight: 80 },
  ]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await api.get('/workout-log');
      if (res.data.success) {
        setLogs(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExercise = () => {
    setExercises([...exercises, { name: '', sets: 3, reps: 10, weight: 0 }]);
  };

  const handleExerciseChange = (index, field, value) => {
    const updated = [...exercises];
    updated[index][field] = value;
    setExercises(updated);
  };

  const handleRemoveExercise = (index) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };

  const handleCreateLog = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await api.post('/workout-log', {
        date,
        duration,
        notes,
        exercise: exercises,
      });

      if (res.data.success) {
        setLogs([res.data.data, ...logs]);
        setIsModalOpen(false);
        setNotes('');
        showToast('Workout log saved successfully!', 'success');
      }
    } catch (err) {
      showToast(getFriendlyErrorMessage(err, "We couldn't save your workout log. Please try again."), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteLog = (logId) => {
    showConfirm({
      title: 'Delete Workout Log',
      message: 'Are you sure you want to delete this session entry?',
      confirmText: 'Delete Log',
      onConfirm: async () => {
        try {
          await api.delete(`/workout-log/${logId}`);
          setLogs(logs.filter((l) => l.id !== logId));
          showToast('Workout log deleted.', 'info');
        } catch (err) {
          showToast(getFriendlyErrorMessage(err, "We couldn't delete your workout log. Please try again."), 'error');
        }
      },
    });
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-[#6B6B6B]">Loading workout logs...</div>;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E5E4] dark:border-[#262626] pb-6">
        <div>
          <span className="text-xs font-semibold text-[#8A7356] dark:text-[#C5B39E] uppercase tracking-wider">Historical Logs</span>
          <h1 className="text-3xl font-extrabold text-[#111111] dark:text-white tracking-tight mt-1">Completed Workout Sessions</h1>
        </div>
        <Button variant="primary" size="md" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} /> Log Completed Session
        </Button>
      </div>

      {/* Log Feed Grid */}
      {logs.length > 0 ? (
        <div className="space-y-4">
          {logs.map((log) => (
            <Card key={log.id} className="p-6 space-y-4 hover:border-[#D6D3D1] dark:hover:border-[#404040]">
              <div className="flex items-center justify-between border-b border-[#E7E5E4] dark:border-[#262626] pb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-[#111111] dark:bg-white text-white dark:text-[#111111] flex items-center justify-center font-bold text-xs">
                    <Calendar size={14} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-[#111111] dark:text-white">{log.date}</h3>
                    <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] flex items-center gap-1">
                      <Clock size={12} /> Duration: {log.duration || '45 mins'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteLog(log.id)}
                  className="text-[#6B6B6B] dark:text-[#A3A3A3] hover:text-red-600 dark:hover:text-red-400 p-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Exercises Performed */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {log.exercises?.map((ex, idx) => (
                  <div key={ex.id || idx} className="p-3 bg-[#F5F4F1] dark:bg-[#262626] rounded-xl border border-[#E7E5E4] dark:border-[#333333] text-xs space-y-1">
                    <p className="font-bold text-[#111111] dark:text-white">{ex.name}</p>
                    <p className="text-[#6B6B6B] dark:text-[#A3A3A3]">
                      {ex.sets} Sets × {ex.reps} Reps @ <strong className="text-[#8A7356] dark:text-[#C5B39E]">{ex.weight} kg</strong>
                    </p>
                  </div>
                ))}
              </div>

              {log.notes && (
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] italic pt-1 border-t border-[#E7E5E4]/60 dark:border-[#262626]/60">
                  Notes: "{log.notes}"
                </p>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center p-12 space-y-4">
          <ClipboardList size={36} className="mx-auto text-[#8A7356] dark:text-[#C5B39E]" />
          <h3 className="text-xl font-bold text-[#111111] dark:text-white">No Workouts Logged Yet</h3>
          <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] max-w-sm mx-auto">
            Log your training sets, reps, and weight lifted to calculate strength gains and volume progress.
          </p>
          <Button variant="primary" size="md" onClick={() => setIsModalOpen(true)}>
            <Plus size={16} /> Log First Session
          </Button>
        </Card>
      )}

      {/* Log Workout Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Log Completed Workout">
        <form onSubmit={handleCreateLog} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Input
                label="Date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div>
              <Input
                label="Duration (mins)"
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="45"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#111111] dark:text-[#E5E5E5] uppercase tracking-wider">Exercises Performed</label>
              <button
                type="button"
                onClick={handleAddExercise}
                className="text-xs font-semibold text-[#8A7356] dark:text-[#C5B39E] hover:underline flex items-center space-x-1 cursor-pointer"
              >
                <PlusCircle size={14} /> <span>Add Exercise</span>
              </button>
            </div>

            {exercises.map((ex, i) => (
              <div key={i} className="p-3 bg-[#F5F4F1] dark:bg-[#262626] border border-[#E7E5E4] dark:border-[#333333] rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#6B6B6B] dark:text-[#A3A3A3]">Exercise #{i + 1}</span>
                  {exercises.length > 1 && (
                    <button type="button" onClick={() => handleRemoveExercise(i)} className="text-red-500 hover:text-red-700 cursor-pointer">
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
                <Input
                  type="text"
                  required
                  placeholder="Exercise Name (e.g. Bench Press)"
                  value={ex.name}
                  onChange={(e) => handleExerciseChange(i, 'name', e.target.value)}
                  className="px-3 py-1.5 h-9"
                />
                <div className="grid grid-cols-3 gap-2">
                  <Input
                    type="text"
                    placeholder="Sets"
                    value={ex.sets}
                    onChange={(e) => handleExerciseChange(i, 'sets', e.target.value)}
                    className="px-2 py-1 h-8"
                  />
                  <Input
                    type="text"
                    placeholder="Reps"
                    value={ex.reps}
                    onChange={(e) => handleExerciseChange(i, 'reps', e.target.value)}
                    className="px-2 py-1 h-8"
                  />
                  <Input
                    type="text"
                    placeholder="Weight (kg)"
                    value={ex.weight}
                    onChange={(e) => handleExerciseChange(i, 'weight', e.target.value)}
                    className="px-2 py-1 h-8"
                  />
                </div>
              </div>
            ))}
          </div>

          <div>
            <Textarea
              label="Session Notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Felt strong on top set, good energy level."
            />
          </div>

          <div className="pt-2 flex justify-end space-x-2">
            <Button variant="secondary" size="md" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" size="md" isLoading={submitting}>Submit Workout Log</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default WorkoutLogs;
