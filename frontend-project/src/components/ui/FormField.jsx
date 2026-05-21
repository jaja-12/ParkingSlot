import React from 'react';

export default function FormField({
  label,
  icon: Icon,
  error,
  success,
  children,
}) {
  const hasError = Boolean(error);
  const hasSuccess = Boolean(success);

  return (
    <div className="space-y-2">
      <div className="relative">
        {Icon ? (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <Icon className={
              hasError
                ? 'h-5 w-5 text-red-500'
                : hasSuccess
                  ? 'h-5 w-5 text-emerald-500'
                  : 'h-5 w-5 text-slate-400'
            } />
          </div>
        ) : null}
        <div>
          {React.Children.map(children, (child) => {
            if (!React.isValidElement(child)) return child;
            const extra = {
              className: `peer w-full ${Icon ? 'pl-11' : 'pl-4'} pr-4 py-3 rounded-2xl border transition-all bg-white/80 dark:bg-slate-900/40 backdrop-blur-xl shadow-sm outline-none focus:ring-2 focus:ring-indigo-500/30 ${hasError ? 'border-red-500/50' : hasSuccess ? 'border-emerald-500/50' : 'border-slate-200 dark:border-slate-700'} ${child.props.className || ''}`,
            };
            return React.cloneElement(child, extra);
          })}
        </div>
        {label ? (
          <label
            className={`absolute ${Icon ? 'left-11' : 'left-4'} top-3 text-sm pointer-events-none text-slate-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-focus:-top-2 peer-focus:text-xs ${
              hasError ? 'text-red-500' : hasSuccess ? 'text-emerald-500' : ''
            }`}
          >
            {label}
          </label>
        ) : null}
      </div>
      {hasError ? <div className="text-sm text-red-600 dark:text-red-300">{error}</div> : null}
      {hasSuccess ? <div className="text-sm text-emerald-600 dark:text-emerald-300">{success}</div> : null}
    </div>
  );
}
