const StatCard = ({ title, value, icon, trend, trendValue, color = 'primary' }) => {
  const colorStyles = {
    primary: 'text-primary',
    success: 'text-success',
    error: 'text-error',
    warning: 'text-warning',
  };

  return (
    <Card className="flex items-start justify-between">
      <div>
        <p className="text-slate-600 text-sm font-medium mb-2">{title}</p>
        <p className="text-3xl font-bold text-slate-900 mb-2">{value}</p>
        {trend && (
          <span className={`text-sm font-semibold ${trend === 'up' ? 'text-success' : 'text-error'}`}>
            {trend === 'up' ? '↑' : '↓'} {trendValue}%
          </span>
        )}
      </div>
      {icon && <div className={`text-3xl ${colorStyles[color]}`}>{icon}</div>}
    </Card>
  );
};

import Card from './Card';

export default StatCard;
