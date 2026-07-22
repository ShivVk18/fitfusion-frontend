import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

export const ThemeToggle = ({ className = '' }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      type="button"
      className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
        isDark
          ? 'bg-[#262626] border-[#404040] text-[#E5E5E5] hover:bg-[#333333]'
          : 'bg-white border-[#E8E6E2] text-[#171717] hover:bg-[#F1EFEA]'
      } ${className}`}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      aria-label="Toggle Theme"
    >
      {isDark ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} className="text-[#7B6A58]" />}
    </button>
  );
};

export default ThemeToggle;
