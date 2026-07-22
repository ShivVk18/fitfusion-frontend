import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const Drawer = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/30 backdrop-blur-xs"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md h-full bg-[#FFFFFF] border-l border-[#E7E5E4] shadow-2xl z-10 flex flex-col p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E7E5E4] mb-4">
              <h3 className="text-lg font-bold text-[#111111]">{title}</h3>
              <button
                onClick={onClose}
                className="p-1.5 text-[#6B6B6B] hover:text-[#111111] hover:bg-[#F5F4F1] rounded-lg transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            <div className="flex-1">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Drawer;
