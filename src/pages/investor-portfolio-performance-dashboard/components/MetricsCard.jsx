import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsCard = ({ 
  title, 
  value, 
  change, 
  changeType, 
  icon, 
  iconColor, 
  subtitle,
  trend = 'up'
}) => {
  const getTrendIcon = () => {
    if (changeType === 'positive') return 'TrendingUp';
    if (changeType === 'negative') return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = () => {
    if (changeType === 'positive') return 'text-success';
    if (changeType === 'negative') return 'text-error';
    return 'text-muted-foreground';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 hover:shadow-card transition-smooth">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-3">
            <div className={`w-10 h-10 ${iconColor} rounded-lg flex items-center justify-center`}>
              <Icon name={icon} size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
              {subtitle && (
                <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-2xl font-bold text-foreground">{value}</div>
            
            {change && (
              <div className="flex items-center space-x-2">
                <div className={`flex items-center space-x-1 ${getTrendColor()}`}>
                  <Icon name={getTrendIcon()} size={14} />
                  <span className="text-sm font-medium">{change}</span>
                </div>
                <span className="text-xs text-muted-foreground">vs last period</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsCard;