import React from 'react';
import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { ShieldAlert, ArrowLeft, LogIn, UserPlus } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { motion } from 'framer-motion';

export const Unauthorized = () => {
  useDocumentTitle('Authentication Required');

  return (
    <div className="min-h-screen bg-[#F5F4F1] dark:bg-[#0D0D0D] text-[#171717] dark:text-[#F5F4F1] flex items-center justify-center p-6 transition-colors duration-200 font-body relative overflow-hidden">
      {/* Decorative background grid/elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      
      {/* Top Controls: Back & Dark Mode Toggle */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
        <Link
          to="/"
          className="flex items-center space-x-2 text-xs font-semibold text-[#6B6B6B] dark:text-[#A3A3A3] hover:text-[#171717] dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md bg-[#FFFFFF] dark:bg-[#171717] border border-[#E8E6E2] dark:border-[#262626] rounded-3xl p-8 shadow-xl space-y-8 animate-in fade-in zoom-in-95 duration-200 text-center relative z-10">
        {/* Animated Shield/Alert Icon */}
        <div className="relative flex justify-center">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-2xl bg-[#F7F6F3] dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] flex items-center justify-center shadow-inner text-[#7B6A58] dark:text-white"
          >
            <ShieldAlert size={40} strokeWidth={1.5} />
          </motion.div>
          
          <span className="absolute -bottom-2 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-[#7B6A58]/10 text-[#7B6A58] dark:text-white border border-[#7B6A58]/20">
            Sign In Required
          </span>
        </div>

        {/* Text Details */}
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-[#171717] dark:text-white tracking-tight font-heading">
            Access Restricted
          </h2>
          <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] leading-relaxed max-w-xs mx-auto">
            You must be logged in to access this page. Please sign in to your account, or register a new one to unlock your personalized fitness features.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link to="/signup" className="flex-1 flex">
            <button className="w-full inline-flex items-center justify-center font-medium transition-colors focus:outline-none select-none cursor-pointer bg-[#FFFFFF] dark:bg-[#262626] text-[#171717] dark:text-white border border-[#E8E6E2] dark:border-[#333333] hover:bg-[#F1EFEA] dark:hover:bg-[#333333] px-4 py-2.5 text-sm rounded-xl gap-2 active:scale-95 duration-100">
              <UserPlus size={16} />
              <span>Create Account</span>
            </button>
          </Link>
          
          <Link to="/login" className="flex-grow flex">
            <Button variant="primary" className="w-full flex-grow py-2.5 text-sm" size="md">
              <LogIn size={16} />
              <span>Sign In</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
