import React from 'react';
import { NavLink, useNavigate, Link } from 'react-router';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { ThemeToggle } from '../ui/ThemeToggle';
import {
  LayoutDashboard,
  Dumbbell,
  ClipboardList,
  TrendingUp,
  Utensils,
  Moon,
  Sparkles,
  BarChart3,
  User,
  Settings,
  LogOut,
  X,
  CreditCard,
} from 'lucide-react';

export const Sidebar = ({ onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'AI Coach', path: '/ai-coach', icon: Sparkles, badge: 'AI' },
    { label: 'Workout Plan', path: '/workout-plan', icon: Dumbbell },
    { label: 'Workout Logs', path: '/workout-logs', icon: ClipboardList },
    { label: 'Progress', path: '/progress', icon: TrendingUp },
    { label: 'Diet & Macros', path: '/diet', icon: Utensils },
    { label: 'Recovery', path: '/recovery', icon: Moon },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
    { label: 'Profile', path: '/profile', icon: User },
    { label: 'Settings', path: '/settings', icon: Settings },
    { label: 'Subscription', path: '/subscription', icon: CreditCard, badge: 'Soon' },
  ];

  return (
    <aside className="w-64 bg-[#FFFFFF] dark:bg-[#171717] border-r border-[#E8E6E2] dark:border-[#262626] flex flex-col justify-between h-full min-h-screen sticky top-0 z-30 font-body transition-colors duration-200">
      <div>
        {/* Brand Header */}
        <div className="p-6 border-b border-[#E8E6E2] dark:border-[#262626] flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 group" title="Navigate to Landing Page">
            <img src="/logo.png" alt="FitFusion AI" className="w-9 h-9 rounded-xl object-cover group-hover:scale-105 transition-all shadow-xs" />
            <div>
              <h1 className="font-bold text-base tracking-tight text-[#171717] dark:text-white leading-none font-heading">FitFusion AI</h1>
              <p className="text-[10px] text-[#6B6B6B] dark:text-[#A3A3A3] mt-1 uppercase tracking-widest font-semibold font-body">Editorial Studio</p>
            </div>
          </Link>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden p-1.5 text-[#6B6B6B] dark:text-[#A3A3A3] hover:text-[#171717] dark:hover:text-white rounded-lg hover:bg-[#F1EFEA] dark:hover:bg-[#262626] transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Navigation Menu */}
        <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-170px)]">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `relative flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    isActive ? 'text-[#F7F6F3] dark:text-[#171717]' : 'text-[#6B6B6B] dark:text-[#A3A3A3] hover:text-[#171717] dark:hover:text-white hover:bg-[#F1EFEA] dark:hover:bg-[#262626]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.div
                        layoutId="sidebarActivePill"
                        className="absolute inset-0 bg-[#171717] dark:bg-white rounded-xl shadow-xs"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <div className="relative z-10 flex items-center space-x-3 font-heading">
                      <Icon size={17} />
                      <span className="font-body">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`relative z-10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md ${
                        isActive ? 'bg-[#7B6A58] text-white' : 'bg-[#7B6A58]/15 text-[#7B6A58]'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* User Footer Profile */}
      <div className="p-4 border-t border-[#E8E6E2] dark:border-[#262626] bg-[#FFFFFF] dark:bg-[#171717]">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="w-9 h-9 rounded-full bg-[#E8E6E2] dark:bg-[#262626] flex items-center justify-center font-bold text-xs text-[#171717] dark:text-white shrink-0 font-heading">
              {user?.firstName ? user.firstName[0].toUpperCase() : 'U'}
            </div>
            <div className="truncate">
              <p className="text-xs font-semibold text-[#171717] dark:text-white truncate font-body">
                {user?.firstName ? `${user.firstName} ${user.secondName || ''}` : user?.username || 'User'}
              </p>
              <p className="text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3] truncate font-body">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center space-x-1 shrink-0">
            <ThemeToggle />
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-2 text-[#6B6B6B] dark:text-[#A3A3A3] hover:text-[#8C6A66] hover:bg-[#8C6A66]/10 rounded-xl transition-colors cursor-pointer"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
