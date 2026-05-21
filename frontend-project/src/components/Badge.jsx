const Badge = ({ children, variant = 'primary', icon = null }) => {
  const variants = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-success/10 text-success',
    error: 'bg-error/10 text-error',
    warning: 'bg-warning/10 text-warning',
  };

  return (
    <span className={`badge ${variants[variant]}`}>
      {icon && <span>{icon}</span>}
      {children}
    </span>
  );
};

export default Badge;
