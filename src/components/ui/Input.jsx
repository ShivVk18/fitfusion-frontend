import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Input = React.forwardRef(({ label, error, icon: Icon, className, type = 'text', ...props }, ref) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && <label className="block text-xs font-semibold text-[#171717] dark:text-[#E5E5E5] font-body">{label}</label>}
      <div className="relative">
        {Icon && (
          <Icon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6B6B] dark:text-[#A3A3A3]" />
        )}
        <input
          ref={ref}
          type={type}
          className={twMerge(
            clsx(
              "w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-[#171717] dark:text-white font-body placeholder:text-[#6B6B6B]/60 dark:placeholder:text-[#A3A3A3]/50 focus:outline-none focus:border-[#171717] dark:focus:border-white transition-colors rounded-xl",
              Icon && "pl-10",
              error && "border-[#8C6A66]",
              className
            )
          )}
          {...props}
        />
      </div>
      {error && <p className="text-[11px] text-[#8C6A66] font-medium">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
