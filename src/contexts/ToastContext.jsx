import React, { createContext, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: null,
    confirmText: 'Confirm',
    cancelText: 'Cancel',
  });

  const showToast = (message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const showConfirm = ({ title, message, onConfirm, confirmText = 'Confirm', cancelText = 'Cancel' }) => {
    setConfirmModal({
      isOpen: true,
      title: title || 'Are you sure?',
      message: message || 'This action cannot be undone.',
      onConfirm: () => {
        if (onConfirm) onConfirm();
        closeConfirm();
      },
      confirmText,
      cancelText,
    });
  };

  const closeConfirm = () => {
    setConfirmModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <ToastContext.Provider value={{ showToast, showConfirm }}>
      {children}

      {/* Floating Toast Notification Stream */}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col space-y-2 pointer-events-none max-w-sm w-full px-4">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between p-4 rounded-2xl shadow-xl border backdrop-blur-md transition-all animate-in fade-in slide-in-from-bottom-3 duration-200 ${
              toast.type === 'error'
                ? 'bg-[#8C6A66] text-white border-[#8C6A66]'
                : toast.type === 'success'
                ? 'bg-[#171717] dark:bg-white text-[#F7F6F3] dark:text-[#171717] border-[#171717] dark:border-white'
                : toast.type === 'warning'
                ? 'bg-[#7B6A58] text-white border-[#7B6A58]'
                : 'bg-white dark:bg-[#262626] text-[#171717] dark:text-white border-[#E8E6E2] dark:border-[#333333]'
            }`}
          >
            <div className="flex items-center space-x-3 pr-2">
              {toast.type === 'error' && <AlertCircle size={18} className="shrink-0" />}
              {toast.type === 'success' && <CheckCircle2 size={18} className="shrink-0 text-[#7B6A58] dark:text-[#7B6A58]" />}
              {toast.type === 'warning' && <AlertTriangle size={18} className="shrink-0" />}
              {toast.type === 'info' && <Info size={18} className="shrink-0 text-[#7B6A58]" />}
              <span className="text-xs font-semibold font-body leading-snug">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 hover:opacity-75 transition-opacity shrink-0"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Modern Confirmation Modal */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white dark:bg-[#171717] border border-[#E8E6E2] dark:border-[#262626] rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 font-body animate-in zoom-in-95 duration-150">
            <div className="flex items-center space-x-3 text-[#171717] dark:text-white">
              <div className="w-10 h-10 rounded-2xl bg-[#8C6A66]/10 text-[#8C6A66] flex items-center justify-center shrink-0">
                <AlertTriangle size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg font-heading">{confirmModal.title}</h3>
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] mt-0.5">{confirmModal.message}</p>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                onClick={closeConfirm}
                className="px-4 py-2 text-xs font-bold text-[#6B6B6B] dark:text-[#A3A3A3] hover:text-[#171717] dark:hover:text-white rounded-xl hover:bg-[#F1EFEA] dark:hover:bg-[#262626] transition-colors cursor-pointer"
              >
                {confirmModal.cancelText}
              </button>
              <button
                onClick={confirmModal.onConfirm}
                className="px-4 py-2 text-xs font-bold text-white bg-[#8C6A66] hover:bg-[#72524E] rounded-xl transition-colors shadow-2xs font-heading cursor-pointer"
              >
                {confirmModal.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export default ToastContext;
