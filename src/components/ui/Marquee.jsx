import React from 'react';
import { motion } from 'framer-motion';

export const Marquee = ({ items, speed = 25, reverse = false, className = '' }) => {
  const duplicatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className={`overflow-hidden whitespace-nowrap flex relative select-none ${className}`}>
      <motion.div
        className="flex space-x-6 items-center shrink-0"
        animate={{
          x: reverse ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: speed,
        }}
      >
        {duplicatedItems.map((item, index) => (
          <div key={index} className="inline-block shrink-0">
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
