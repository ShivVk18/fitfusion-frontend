import React, { useEffect, useState } from 'react';
import api from '../lib/axios';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Textarea } from '../components/ui/Textarea';
import { User, Activity, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Profile = () => {
  const { setUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    age: '',
    gender: 'Male',
    weight: '',
    height: '',
    fitnessGoal: 'Hypertrophy & Strength',
    experienceLevel: 'Intermediate',
    injuries: '',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/profile');
      if (res.data.success) {
        const u = res.data.data;
        setProfile(u);
        setFormData({
          username: u.username || '',
          email: u.email || '',
          age: u.age || '',
          gender: u.gender || 'Male',
          weight: u.weight || '',
          height: u.height || '',
          fitnessGoal: u.fitnessGoal || 'Hypertrophy & Strength',
          experienceLevel: u.experienceLevel || 'Intermediate',
          injuries: u.injuries || '',
        });
      }
    } catch (err) {
      setError('Failed to load profile details.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const res = await api.put('/profile', formData);
      if (res.data.success) {
        setProfile(res.data.data);
        setUser(res.data.data);
        setMessage('Profile updated successfully!');
      }
    } catch (err) {
      setError('Failed to update profile parameters.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-[#6B6B6B]">Loading profile data...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="border-b border-[#E7E5E4] dark:border-[#262626] pb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-[#8A7356] dark:text-[#C5B39E] uppercase tracking-wider">User Identity</span>
          <h1 className="text-3xl font-extrabold text-[#111111] dark:text-white tracking-tight mt-1">Profile & Physical Parameters</h1>
        </div>
        <Badge variant={profile?.isProfileSetup ? 'success' : 'warning'}>
          {profile?.isProfileSetup ? 'Profile Configured' : 'Setup Required'}
        </Badge>
      </div>

      {message && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 rounded-xl text-emerald-800 dark:text-emerald-200 text-xs flex items-center space-x-2">
          <CheckCircle size={16} />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 rounded-xl text-red-800 dark:text-red-200 text-xs flex items-center space-x-2">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Details */}
        <Card>
          <CardHeader>
            <CardTitle>Account Identification</CardTitle>
            <CardDescription>Primary login credentials and display names</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Input
                label="Username"
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              />
            </div>
            <div>
              <Input
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Physical Biometrics */}
        <Card>
          <CardHeader>
            <CardTitle>Physical Metrics & Biometrics</CardTitle>
            <CardDescription>Used to personalize your daily calories, workout intensity, and recovery guidance</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <Input
                label="Age"
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                placeholder="25"
              />
            </div>

            <div>
              <Select
                label="Gender"
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                options={['Male', 'Female', 'Non-Binary']}
              />
            </div>

            <div>
              <Input
                label="Weight (kg)"
                type="text"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                placeholder="75"
              />
            </div>

            <div>
              <Input
                label="Height (cm)"
                type="text"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                placeholder="178"
              />
            </div>

            <div>
              <Select
                label="Fitness Goal"
                value={formData.fitnessGoal}
                onChange={(e) => setFormData({ ...formData, fitnessGoal: e.target.value })}
                options={[
                  { label: 'Hypertrophy & Strength', value: 'Hypertrophy & Strength' },
                  { label: 'Fat Loss & Lean Definition', value: 'Fat Loss & Lean Definition' },
                  { label: 'Endurance & General Fitness', value: 'Endurance & General Fitness' },
                  { label: 'Powerlifting & Maximal Strength', value: 'Powerlifting & Maximal Strength' }
                ]}
              />
            </div>

            <div>
              <Select
                label="Experience Level"
                value={formData.experienceLevel}
                onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                options={[
                  { label: 'Beginner (< 1 Year)', value: 'Beginner' },
                  { label: 'Intermediate (1-3 Years)', value: 'Intermediate' },
                  { label: 'Advanced (3+ Years)', value: 'Advanced' }
                ]}
              />
            </div>

            <div className="sm:col-span-3">
              <Textarea
                label="Injuries or Physical Limitations"
                rows={2}
                value={formData.injuries}
                onChange={(e) => setFormData({ ...formData, injuries: e.target.value })}
                placeholder="e.g. Lower back pain during heavy deadlifts, rotator cuff sensitivity"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" size="lg" isLoading={saving}>
            Save Profile Changes
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
