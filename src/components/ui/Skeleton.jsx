import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Skeleton = ({ className, ...props }) => {
  return (
    <div
      className={twMerge(clsx("animate-pulse rounded-md bg-[#E7E5E4]/70 dark:bg-[#262626]", className))}
      {...props}
    />
  );
};

export default Skeleton;
