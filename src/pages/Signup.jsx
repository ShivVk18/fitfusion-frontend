import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { getFriendlyErrorMessage } from '../lib/utils';
import { Button } from '../components/ui/button';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { AlertCircle, Lock, Mail, User as UserIcon, ArrowLeft } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';

export const Signup = () => {
  useDocumentTitle('Create Account');
  const { signup, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [secondName, setSecondName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signup({
        firstName,
        secondName,
        username,
        email,
        password,
      });

      // Auto login after signup
      await login({ signInType: 1, email, password });
      showToast('Account created! Welcome to FitFusion.', 'success');
      navigate('/profile');
    } catch (err) {
      const msg = getFriendlyErrorMessage(err, 'Registration failed. Please check input details.');
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F4F1] dark:bg-[#0D0D0D] text-[#171717] dark:text-[#F5F4F1] flex items-center justify-center p-6 transition-colors duration-200 font-body relative">
      {/* Top Controls: Back & Dark Mode Toggle */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center space-x-2 text-xs font-semibold text-[#6B6B6B] dark:text-[#A3A3A3] hover:text-[#171717] dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md bg-[#FFFFFF] dark:bg-[#171717] border border-[#E8E6E2] dark:border-[#262626] rounded-3xl p-8 shadow-xl space-y-6 animate-in fade-in zoom-in-95 duration-200">
        {/* Header with Clickable Logo to Landing Page */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block cursor-pointer group mb-2" title="Navigate to Landing Page">
            <img src="/logo.png" alt="FitFusion AI" className="w-11 h-11 rounded-2xl object-cover mx-auto group-hover:scale-105 transition-all shadow-md" />
          </Link>
          <h2 className="text-2xl font-bold text-[#171717] dark:text-white tracking-tight font-heading">Create Account</h2>
          <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Join FitFusion for tailored fitness guidance</p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-xs flex items-center space-x-2">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">First Name</label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="John"
                className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-[#171717] dark:text-white rounded-xl focus:outline-none focus:border-[#171717] dark:focus:border-white transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">Last Name</label>
              <input
                type="text"
                value={secondName}
                onChange={(e) => setSecondName(e.target.value)}
                placeholder="Doe"
                className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-[#171717] dark:text-white rounded-xl focus:outline-none focus:border-[#171717] dark:focus:border-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">Username</label>
            <div className="relative">
              <UserIcon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6B6B] dark:text-[#A3A3A3]" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="johndoe"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-[#171717] dark:text-white rounded-xl focus:outline-none focus:border-[#171717] dark:focus:border-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6B6B] dark:text-[#A3A3A3]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-[#171717] dark:text-white rounded-xl focus:outline-none focus:border-[#171717] dark:focus:border-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6B6B] dark:text-[#A3A3A3]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-[#171717] dark:text-white rounded-xl focus:outline-none focus:border-[#171717] dark:focus:border-white transition-colors"
              />
            </div>
          </div>

          <Button type="submit" variant="primary" size="md" className="w-full mt-2 font-heading" isLoading={loading}>
            Create Account
          </Button>
        </form>

        <div className="text-center text-xs text-[#6B6B6B] dark:text-[#A3A3A3] pt-2">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#171717] dark:text-white hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
