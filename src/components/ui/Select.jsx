import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Select = React.forwardRef(({ label, options = [], error, className, ...props }, ref) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && <label className="block text-xs font-semibold text-[#171717] dark:text-[#E5E5E5] font-body">{label}</label>}
      <select
        ref={ref}
        className={twMerge(
          clsx(
            "w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] text-[#171717] dark:text-white font-body focus:outline-none focus:border-[#171717] dark:focus:border-white transition-colors cursor-pointer rounded-xl",
            error && "border-[#8C6A66]",
            className
          )
        )}
        {...props}
      >
        {options.map((opt, idx) => (
          <option key={idx} value={typeof opt === 'object' ? opt.value : opt} className="bg-white dark:bg-[#262626] text-[#171717] dark:text-white">
            {typeof opt === 'object' ? opt.label : opt}
          </option>
        ))}
      </select>
      {error && <p className="text-[11px] text-[#8C6A66] font-medium">{error}</p>}
    </div>
  );
});

Select.displayName = 'Select';
export default Select;
