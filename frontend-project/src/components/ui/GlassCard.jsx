import React from 'react';

export default function GlassCard({
  children,
  className = '',
  as: Component = 'div',
  hover = true,
}) {
  const base =
    'rounded-2xl border border-white/20 bg-white/70 dark:bg-slate-900/40 backdrop-blur-xl shadow-sm transition duration-200';

  return React.createElement(
    Component,
    { className: `${base} ${hover ? 'hover:-translate-y-0.5' : ''} ${className}` },
    children
  );
}
