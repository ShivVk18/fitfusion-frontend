import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Textarea = React.forwardRef(({ label, error, className, rows = 3, ...props }, ref) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && <label className="block text-xs font-semibold text-[#171717] dark:text-[#E5E5E5] font-body">{label}</label>}
      <textarea
        ref={ref}
        rows={rows}
        className={twMerge(
          clsx(
            "w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-[#171717] dark:text-white font-body placeholder:text-[#6B6B6B]/60 dark:placeholder:text-[#A3A3A3]/50 focus:outline-none focus:border-[#171717] dark:focus:border-white transition-colors rounded-xl",
            error && "border-[#8C6A66]",
            className
          )
        )}
        {...props}
      />
      {error && <p className="text-[11px] text-[#8C6A66] font-medium">{error}</p>}
    </div>
  );
});

Textarea.displayName = 'Textarea';
export default Textarea;
