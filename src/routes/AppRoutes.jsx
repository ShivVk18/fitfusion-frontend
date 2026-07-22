import React from 'react';
import { Routes, Route, Navigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import AppLayout from '../components/layout/AppLayout';

import Landing from '../pages/Landing';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile';
import WorkoutPlan from '../pages/WorkoutPlan';
import WorkoutLogs from '../pages/WorkoutLogs';
import ProgressPage from '../pages/ProgressPage';
import DietPage from '../pages/DietPage';
import RecoveryPage from '../pages/RecoveryPage';
import AiCoachPage from '../pages/AiCoachPage';
import AnalyticsPage from '../pages/AnalyticsPage';
import SettingsPage from '../pages/SettingsPage';
import Subscription from '../pages/Subscription';
import NotFound from '../pages/NotFound';
import Unauthorized from '../pages/Unauthorized';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen bg-[#F5F4F1] flex items-center justify-center text-xs text-[#6B6B6B]">Authenticating...</div>;
  }

  if (!user) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

const PublicOnlyRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen bg-[#F5F4F1] flex items-center justify-center text-xs text-[#6B6B6B]">Authenticating...</div>;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
      <Route path="/signup" element={<PublicOnlyRoute><Signup /></PublicOnlyRoute>} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/workout-plan" element={<WorkoutPlan />} />
        <Route path="/workout-logs" element={<WorkoutLogs />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/diet" element={<DietPage />} />
        <Route path="/recovery" element={<RecoveryPage />} />
        <Route path="/ai-coach" element={<AiCoachPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/subscription" element={<Subscription />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
