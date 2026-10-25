import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/Badge';
import { Select } from '../components/ui/Select';
import { Settings, Shield, Bell, Key, Database } from 'lucide-react';

export const SettingsPage = () => {
  const [unitSystem, setUnitSystem] = useState('Metric (kg / cm)');
  const [savedMessage, setSavedMessage] = useState('');

  const handleSave = () => {
    setSavedMessage('Application settings updated.');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-[#E7E5E4] dark:border-[#262626] pb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-[#8A7356] dark:text-[#C5B39E] uppercase tracking-wider">Preferences</span>
          <h1 className="text-3xl font-extrabold text-[#111111] dark:text-white tracking-tight mt-1">Application Settings</h1>
        </div>
      </div>

      {savedMessage && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 rounded-xl text-emerald-800 dark:text-emerald-200 text-xs font-semibold">
          {savedMessage}
        </div>
      )}

      {/* System Units */}
      <Card>
        <CardHeader>
          <CardTitle>Measurement Unit System</CardTitle>
          <CardDescription>Default display standards across metrics and workout logs</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Select
              label="Units Standard"
              value={unitSystem}
              onChange={(e) => setUnitSystem(e.target.value)}
              options={['Metric (kg / cm)', 'Imperial (lbs / inches)']}
              className="w-full sm:w-64"
            />
          </div>
        </CardContent>
      </Card>

      {/* Personalization Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Intelligent Personalization</CardTitle>
          <CardDescription>Adaptive recommendations and coaching preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
          <div className="flex items-center justify-between border-b border-[#E7E5E4] dark:border-[#262626] pb-3">
            <div>
              <p className="font-bold text-[#111111] dark:text-white">Personalized Coaching</p>
              <p>Adaptive fitness & nutrition recommendations enabled</p>
            </div>
            <Badge variant="accent">Active</Badge>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <p className="font-bold text-[#111111] dark:text-white">Coaching History & Insights</p>
              <p>Save training history and personalized recommendations securely</p>
            </div>
            <Badge variant="success">Enabled</Badge>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button variant="primary" size="lg" onClick={handleSave}>
          Save Preferences
        </Button>
      </div>
    </div>
  );
};

export default SettingsPage;
