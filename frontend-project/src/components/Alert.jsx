const Alert = ({ variant = 'info', title, children, icon = null, onClose = null }) => {
  const variants = {
    success: 'alert-success',
    error: 'alert-error',
    warning: 'alert-warning',
    info: 'alert-info',
  };

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  return (
    <div className={`alert ${variants[variant]}`}>
      <span className="text-lg font-bold">{icon || icons[variant]}</span>
      <div className="flex-1">
        {title && <p className="font-semibold">{title}</p>}
        <p className="text-sm">{children}</p>
      </div>
      {onClose && (
        <button onClick={onClose} className="text-xl leading-none hover:opacity-70">×</button>
      )}
    </div>
  );
};

export default Alert;
