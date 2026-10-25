import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Sparkles } from 'lucide-react';
import Sidebar from './Sidebar';

export const AppLayout = () => {
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  React.useEffect(() => {
    const titlesMap = {
      '/dashboard': 'Dashboard',
      '/ai-coach': 'AI Coach',
      '/workout-plan': 'Workout Plan',
      '/workout-logs': 'Workout Logs',
      '/progress': 'Progress Tracker',
      '/diet': 'Nutrition & Diet Studio',
      '/recovery': 'Sleep & CNS Recovery',
      '/analytics': 'Data & Analytics',
      '/profile': 'Profile Parameters',
      '/settings': 'Settings',
      '/subscription': 'Subscription & Tiers',
    };
    
    const pageName = titlesMap[location.pathname];
    document.title = pageName ? `${pageName} | FitFusion AI` : 'FitFusion AI — Premium Personal Fitness Platform';
  }, [location.pathname]);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#F5F4F1] dark:bg-[#0D0D0D] text-[#171717] dark:text-[#F5F4F1] font-body transition-colors duration-200">
      {/* Desktop Sticky Sidebar */}
      <div className="hidden lg:block shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Top Header Bar */}
      <header className="lg:hidden sticky top-0 z-30 bg-white dark:bg-[#171717] border-b border-[#E8E6E2] dark:border-[#262626] px-4 py-3 flex items-center justify-between shadow-2xs">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="p-2 text-[#171717] dark:text-white hover:bg-[#F1EFEA] dark:hover:bg-[#262626] rounded-xl transition-colors cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-[#171717] dark:bg-white text-[#F7F6F3] dark:text-[#171717] flex items-center justify-center font-bold text-sm font-heading">
              F
            </div>
            <span className="font-bold text-sm text-[#171717] dark:text-white font-heading">FitFusion AI</span>
          </div>
        </div>

        <span className="text-[11px] font-bold text-[#7B6A58] bg-[#7B6A58]/10 px-2.5 py-1 rounded-full flex items-center gap-1 font-body">
          <Sparkles size={12} /> Intelligent Coach
        </span>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />

            {/* Slide-in Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              className="relative z-10 w-64 h-full bg-white dark:bg-[#171717] shadow-2xl"
            >
              <Sidebar onClose={() => setIsMobileOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default AppLayout;
