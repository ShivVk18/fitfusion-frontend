import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Progress = ({ value = 0, max = 100, className, barClassName }) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={twMerge(clsx("w-full h-2 bg-[#E8E6E2] dark:bg-[#333333] rounded-full overflow-hidden", className))}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }}
        className={twMerge(clsx("h-full bg-[#7B6A58] dark:bg-[#9A846E] rounded-full", barClassName))}
      />
    </div>
  );
};

export default Progress;
