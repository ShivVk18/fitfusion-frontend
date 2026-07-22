import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Button = React.forwardRef(({
  children,
  className,
  variant = 'primary',
  size = 'md',
  disabled,
  isLoading,
  type = 'button',
  onClick,
  ...props
}, ref) => {
  const base = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed select-none cursor-pointer";
  
  const variants = {
    primary: "bg-[#171717] dark:bg-white text-[#F7F6F3] dark:text-[#171717] hover:bg-[#262626] dark:hover:bg-[#E5E5E5] shadow-2xs border border-transparent",
    accent: "bg-[#7B6A58] text-white hover:bg-[#685848] shadow-2xs border border-transparent",
    secondary: "bg-[#FFFFFF] dark:bg-[#262626] text-[#171717] dark:text-white border border-[#E8E6E2] dark:border-[#333333] hover:bg-[#F1EFEA] dark:hover:bg-[#333333]",
    ghost: "bg-transparent text-[#171717] dark:text-white hover:bg-[#F1EFEA] dark:hover:bg-[#262626]",
    outline: "border border-[#171717] dark:border-white bg-transparent text-[#171717] dark:text-white hover:bg-[#171717] dark:hover:bg-white hover:text-[#F7F6F3] dark:hover:text-[#171717]",
    danger: "bg-[#8C6A66] text-white hover:bg-[#785955]",
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs rounded-lg gap-1.5",
    md: "px-4 py-2 text-sm rounded-xl gap-2",
    lg: "px-6 py-3 text-base rounded-xl gap-2.5",
    icon: "p-2 rounded-xl",
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={twMerge(clsx(base, variants[variant], sizes[size], className))}
      {...props}
    >
      {isLoading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-1.5" />
      ) : null}
      {children}
    </motion.button>
  );
});

Button.displayName = 'Button';
export default Button;
