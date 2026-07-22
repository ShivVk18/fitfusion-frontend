import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export const AccordionItem = ({ title, children, isOpen, onToggle }) => {
  return (
    <div className="bg-[#FFFFFF] dark:bg-[#171717] border border-[#E8E6E2] dark:border-[#262626] rounded-xl overflow-hidden transition-colors">
      <button
        onClick={onToggle}
        className="w-full p-5 text-left flex justify-between items-center text-sm font-bold text-[#171717] dark:text-white font-heading cursor-pointer hover:bg-[#F7F6F3] dark:hover:bg-[#1E1E1E] transition-colors"
      >
        <span>{title}</span>
        <ChevronDown
          size={18}
          className={`transition-transform duration-200 text-[#6B6B6B] dark:text-[#A3A3A3] ${isOpen ? 'rotate-180 !text-[#171717] dark:!text-white' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="p-5 pt-0 text-xs text-[#6B6B6B] dark:text-[#A3A3A3] leading-relaxed border-t border-[#E8E6E2]/50 dark:border-[#262626] font-body">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Accordion = ({ items = [] }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <AccordionItem
          key={idx}
          title={item.title || item.q}
          isOpen={openIndex === idx}
          onToggle={() => handleToggle(idx)}
        >
          {item.content || item.a}
        </AccordionItem>
      ))}
    </div>
  );
};

export default Accordion;
