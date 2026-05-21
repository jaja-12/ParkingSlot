/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useMemo, useState } from 'react';
import { CheckCircle2, XCircle, Info } from 'lucide-react';

const ToastContext = createContext({ pushToast: () => {} });

function iconFor(type) {
  if (type === 'success') return CheckCircle2;
  if (type === 'error') return XCircle;
  return Info;
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const pushToast = ({ type = 'info', title, message, duration = 3500 }) => {
    const id = Math.random().toString(16).slice(2);
    const ToastIcon = iconFor(type);

    setToasts((t) => [
      ...t,
      { id, type, title, message, duration, ToastIcon },
    ]);

    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, duration);
  };

  const value = useMemo(() => ({ pushToast }), []);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-50 w-[360px] max-w-[calc(100vw-2rem)]">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="mb-3 overflow-hidden rounded-2xl border bg-white/80 shadow-lg backdrop-blur-xl transition dark:bg-slate-900/70"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-start gap-3 p-4">
              <div className="pt-0.5">
                <t.ToastIcon className={
                  t.type === 'success'
                    ? 'h-5 w-5 text-emerald-500'
                    : t.type === 'error'
                      ? 'h-5 w-5 text-red-500'
                      : 'h-5 w-5 text-indigo-500'
                } />
              </div>
              <div className="min-w-0">
                {t.title && <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{t.title}</div>}
                {t.message && <div className="mt-0.5 break-words text-sm text-slate-600 dark:text-slate-300">{t.message}</div>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
