import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';

const EcosystemHealthScore = ({ score, metrics }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getScoreBackground = (score) => {
    if (score >= 80) return 'bg-success/10';
    if (score >= 60) return 'bg-warning/10';
    return 'bg-error/10';
  };

  const getScoreIcon = (score) => {
    if (score >= 80) return 'TrendingUp';
    if (score >= 60) return 'Minus';
    return 'TrendingDown';
  };

  const pieData = [
    { name: 'Pontuação', value: score, color: 'var(--color-primary)' },
    { name: 'Restante', value: 100 - score, color: 'var(--color-muted)' }
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0];
      if (data?.payload?.name === 'Pontuação') {
        return (
          <div className="bg-card border border-border rounded-lg p-3 shadow-modal">
            <p className="text-sm font-medium text-foreground">Saúde do Ecossistema</p>
            <p className="text-lg font-bold text-primary">{data?.value}/100</p>
          </div>
        );
      }
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Saúde do Ecossistema</h3>
          <p className="text-sm text-muted-foreground">Índice consolidado de performance</p>
        </div>
        <Icon name="Activity" size={20} className="text-muted-foreground" />
      </div>
      <div className="flex items-center justify-center mb-6">
        <div className="relative">
          <div className="w-32 h-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                >
                  {pieData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className={`text-2xl font-bold ${getScoreColor(score)}`}>{score}</div>
              <div className="text-xs text-muted-foreground">de 100</div>
            </div>
          </div>
        </div>
      </div>
      <div className={`flex items-center justify-center p-3 rounded-lg ${getScoreBackground(score)} mb-6`}>
        <Icon name={getScoreIcon(score)} size={16} className={getScoreColor(score)} />
        <span className={`ml-2 text-sm font-medium ${getScoreColor(score)}`}>
          {score >= 80 ? 'Ecossistema Saudável' : score >= 60 ? 'Ecossistema Moderado' : 'Ecossistema em Desenvolvimento'}
        </span>
      </div>
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-foreground">Componentes do Índice</h4>
        {metrics?.map((metric, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{metric?.name}</span>
              <span className="font-medium text-foreground">{metric?.value}/100</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${metric?.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-muted/30 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div className="text-sm">
            <p className="text-foreground font-medium mb-1">Sobre o Índice</p>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Calculado com base em volume de investimentos, número de startups ativas, 
              taxa de sucesso, diversidade setorial e crescimento regional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EcosystemHealthScore;