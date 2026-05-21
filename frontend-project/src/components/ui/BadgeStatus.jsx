import React from 'react';

export default function BadgeStatus({ status }) {
  const s = (status || '').toLowerCase();

  const map = {
    available: {
      dot: 'bg-emerald-400',
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-700 dark:text-emerald-300',
      border: 'border-emerald-500/20',
    },
    occupied: {
      dot: 'bg-red-500',
      bg: 'bg-red-500/10',
      text: 'text-red-700 dark:text-red-300',
      border: 'border-red-500/20',
    },
    reserved: {
      dot: 'bg-amber-500',
      bg: 'bg-amber-500/10',
      text: 'text-amber-700 dark:text-amber-300',
      border: 'border-amber-500/20',
    },
  };

  const cfg = map[s] || {
    dot: 'bg-slate-400',
    bg: 'bg-slate-500/10',
    text: 'text-slate-700 dark:text-slate-300',
    border: 'border-slate-500/20',
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${cfg.bg} ${cfg.text} ${cfg.border}`}
      aria-label={`Status: ${status}`}
    >
      <span className={`h-2 w-2 rounded-full ${cfg.dot}`} />
      {status || '—'}
    </span>
  );
}

