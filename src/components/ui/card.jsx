import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Card = ({ children, className, hover = true, ...props }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -2, transition: { duration: 0.18, ease: 'easeOut' } } : undefined}
      className={twMerge(
        clsx(
          'rounded-2xl p-6 bg-white dark:bg-[#171717] border border-[#E8E6E2] dark:border-[#262626] shadow-xs dark:shadow-none transition-all duration-200',
          className
        )
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const CardHeader = ({ children, className, ...props }) => (
  <div className={twMerge(clsx('mb-4 flex flex-col space-y-1', className))} {...props}>
    {children}
  </div>
);

export const CardTitle = ({ children, className, ...props }) => {
  return (
    <h3
      className={twMerge(
        clsx(
          'text-lg font-bold tracking-tight font-heading text-[#171717] dark:text-white',
          className
        )
      )}
      {...props}
    >
      {children}
    </h3>
  );
};

export const CardDescription = ({ children, className, ...props }) => {
  return (
    <p
      className={twMerge(
        clsx(
          'text-xs font-body text-[#6B6B6B] dark:text-[#A3A3A3]',
          className
        )
      )}
      {...props}
    >
      {children}
    </p>
  );
};

export const CardContent = ({ children, className, ...props }) => (
  <div className={twMerge(clsx('', className))} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ children, className, ...props }) => {
  return (
    <div
      className={twMerge(
        clsx(
          'mt-4 pt-4 flex items-center justify-between border-t border-[#E8E6E2] dark:border-[#262626]',
          className
        )
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
