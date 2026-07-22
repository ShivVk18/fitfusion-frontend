import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Badge = ({ children, variant = 'default', className, ...props }) => {
  const variants = {
    default: "bg-[#171717] text-[#F7F6F3] dark:bg-white dark:text-[#171717]",
    accent: "bg-[#7B6A58]/12 text-[#7B6A58] border border-[#7B6A58]/25 dark:bg-[#7B6A58]/20 dark:text-[#C5B39E] dark:border-[#7B6A58]/40",
    secondary: "bg-[#E8E6E2] text-[#171717] dark:bg-[#262626] dark:text-[#E5E5E5]",
    outline: "border border-[#E8E6E2] text-[#6B6B6B] dark:border-[#333333] dark:text-[#A3A3A3]",
    success: "bg-[#6E7F64]/12 text-[#6E7F64] border border-[#6E7F64]/25 dark:bg-[#6E7F64]/20 dark:border-[#6E7F64]/30",
    warning: "bg-[#9B8C63]/12 text-[#9B8C63] border border-[#9B8C63]/25 dark:bg-[#9B8C63]/20 dark:border-[#9B8C63]/30",
    error: "bg-[#8C6A66]/12 text-[#8C6A66] border border-[#8C6A66]/25 dark:bg-[#8C6A66]/20 dark:border-[#8C6A66]/30",
  };

  return (
    <span
      className={twMerge(
        clsx(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wider transition-colors uppercase font-body",
          variants[variant],
          className
        )
      )}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
