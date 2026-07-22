import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Tabs = ({ tabs = [], activeTab, onChange, className }) => {
  const [current, setCurrent] = useState(activeTab || (tabs[0] && tabs[0].id));

  const handleSelect = (id) => {
    setCurrent(id);
    if (onChange) onChange(id);
  };

  const selected = activeTab !== undefined ? activeTab : current;

  return (
    <div className={twMerge(clsx("flex space-x-1 border-b border-[#E8E6E2] dark:border-[#262626] pb-px overflow-x-auto", className))}>
      {tabs.map((tab) => {
        const isActive = tab.id === selected;
        return (
          <button
            key={tab.id}
            onClick={() => handleSelect(tab.id)}
            className={clsx(
              "relative px-4 py-2.5 text-xs font-semibold transition-colors select-none cursor-pointer whitespace-nowrap",
              isActive
                ? "text-[#171717] dark:text-white"
                : "text-[#6B6B6B] dark:text-[#A3A3A3] hover:text-[#171717] dark:hover:text-white"
            )}
          >
            {tab.label}
            {isActive && (
              <motion.div
                layoutId="activeTabUnderline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7B6A58] dark:bg-[#C5B39E] rounded-full"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
