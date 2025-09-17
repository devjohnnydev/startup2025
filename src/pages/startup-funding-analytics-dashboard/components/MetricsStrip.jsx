import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsStrip = ({ metrics }) => {
  const formatCurrency = (value) => {
    if (value >= 1000000) {
      return `R$ ${(value / 1000000)?.toFixed(1)}M`;
    } else if (value >= 1000) {
      return `R$ ${(value / 1000)?.toFixed(0)}K`;
    }
    return `R$ ${value?.toLocaleString('pt-BR')}`;
  };

  const formatDays = (days) => {
    if (days >= 365) {
      return `${(days / 365)?.toFixed(1)} anos`;
    } else if (days >= 30) {
      return `${(days / 30)?.toFixed(0)} meses`;
    }
    return `${days} dias`;
  };

  const getChangeColor = (change) => {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  const getChangeIcon = (change) => {
    if (change > 0) return 'TrendingUp';
    if (change < 0) return 'TrendingDown';
    return 'Minus';
  };

  const sparklineData = [65, 59, 80, 81, 56, 55, 40, 45, 60, 70, 75, 85];

  const renderSparkline = (data, color = '#3B82F6') => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min;
    
    const points = data?.map((value, index) => {
      const x = (index / (data?.length - 1)) * 60;
      const y = 20 - ((value - min) / range) * 20;
      return `${x},${y}`;
    })?.join(' ');

    return (
      <svg width="60" height="20" className="ml-2">
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          className="opacity-70"
        />
      </svg>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Funding Velocity */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-card">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
              <Icon name="Zap" size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Velocidade de Funding</p>
              <p className="text-2xl font-bold text-foreground">{metrics?.fundingVelocity}</p>
            </div>
          </div>
          {renderSparkline(sparklineData, '#3B82F6')}
        </div>
        <div className="flex items-center">
          <Icon 
            name={getChangeIcon(metrics?.fundingVelocityChange)} 
            size={16} 
            className={`mr-1 ${getChangeColor(metrics?.fundingVelocityChange)}`} 
          />
          <span className={`text-sm font-medium ${getChangeColor(metrics?.fundingVelocityChange)}`}>
            {metrics?.fundingVelocityChange > 0 ? '+' : ''}{metrics?.fundingVelocityChange}%
          </span>
          <span className="text-sm text-muted-foreground ml-2">vs período anterior</span>
        </div>
      </div>
      {/* Average Round Size */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-card">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mr-3">
              <Icon name="DollarSign" size={20} className="text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tamanho Médio da Rodada</p>
              <p className="text-2xl font-bold text-foreground">{formatCurrency(metrics?.averageRoundSize)}</p>
            </div>
          </div>
          {renderSparkline([45, 52, 48, 61, 58, 65, 72, 69, 75, 78, 82, 85], '#10B981')}
        </div>
        <div className="flex items-center">
          <Icon 
            name={getChangeIcon(metrics?.averageRoundSizeChange)} 
            size={16} 
            className={`mr-1 ${getChangeColor(metrics?.averageRoundSizeChange)}`} 
          />
          <span className={`text-sm font-medium ${getChangeColor(metrics?.averageRoundSizeChange)}`}>
            {metrics?.averageRoundSizeChange > 0 ? '+' : ''}{metrics?.averageRoundSizeChange}%
          </span>
          <span className="text-sm text-muted-foreground ml-2">vs período anterior</span>
        </div>
      </div>
      {/* Time to Funding */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-card">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center mr-3">
              <Icon name="Clock" size={20} className="text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tempo até Funding</p>
              <p className="text-2xl font-bold text-foreground">{formatDays(metrics?.timeToFunding)}</p>
            </div>
          </div>
          {renderSparkline([90, 85, 88, 82, 79, 75, 73, 70, 68, 65, 62, 58], '#D97706')}
        </div>
        <div className="flex items-center">
          <Icon 
            name={getChangeIcon(metrics?.timeToFundingChange)} 
            size={16} 
            className={`mr-1 ${getChangeColor(metrics?.timeToFundingChange)}`} 
          />
          <span className={`text-sm font-medium ${getChangeColor(metrics?.timeToFundingChange)}`}>
            {metrics?.timeToFundingChange > 0 ? '+' : ''}{metrics?.timeToFundingChange}%
          </span>
          <span className="text-sm text-muted-foreground ml-2">vs período anterior</span>
        </div>
      </div>
      {/* Valuation Trends */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-card">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center mr-3">
              <Icon name="TrendingUp" size={20} className="text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tendência de Valuation</p>
              <p className="text-2xl font-bold text-foreground">{formatCurrency(metrics?.averageValuation)}</p>
            </div>
          </div>
          {renderSparkline([40, 45, 50, 48, 55, 60, 58, 65, 70, 75, 80, 85], '#3B82F6')}
        </div>
        <div className="flex items-center">
          <Icon 
            name={getChangeIcon(metrics?.valuationTrendChange)} 
            size={16} 
            className={`mr-1 ${getChangeColor(metrics?.valuationTrendChange)}`} 
          />
          <span className={`text-sm font-medium ${getChangeColor(metrics?.valuationTrendChange)}`}>
            {metrics?.valuationTrendChange > 0 ? '+' : ''}{metrics?.valuationTrendChange}%
          </span>
          <span className="text-sm text-muted-foreground ml-2">vs período anterior</span>
        </div>
      </div>
    </div>
  );
};

export default MetricsStrip;