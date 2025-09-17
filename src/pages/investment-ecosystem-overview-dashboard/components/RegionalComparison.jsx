import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const RegionalComparison = ({ data }) => {
  const formatCurrency = (value) => {
    return `R$ ${(value / 1000000)?.toFixed(1)}M`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-modal">
          <p className="text-sm font-medium text-foreground mb-2">{label}</p>
          <div className="space-y-1">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Volume:</span>
              <span className="font-medium text-foreground">{formatCurrency(data?.volume)}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Startups:</span>
              <span className="font-medium text-foreground">{data?.startups?.toLocaleString('pt-BR')}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Crescimento:</span>
              <span className={`font-medium ${data?.growth >= 0 ? 'text-success' : 'text-error'}`}>
                {data?.growth > 0 ? '+' : ''}{data?.growth}%
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const getBarColor = (region) => {
    if (region === 'Brasil') return 'var(--color-primary)';
    return 'var(--color-muted)';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Comparação Regional</h3>
          <p className="text-sm text-muted-foreground">Performance vs mercados globais</p>
        </div>
        <Icon name="Globe" size={20} className="text-muted-foreground" />
      </div>
      <div className="h-64 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="horizontal" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              type="number" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              tickFormatter={formatCurrency}
            />
            <YAxis 
              type="category" 
              dataKey="region"
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="volume" 
              fill="var(--color-primary)"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-3">
        {data?.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${item?.region === 'Brasil' ? 'bg-primary' : 'bg-muted-foreground'}`} />
              <span className="text-sm font-medium text-foreground">{item?.region}</span>
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <span className="text-muted-foreground">{item?.startups?.toLocaleString('pt-BR')} startups</span>
              <div className={`flex items-center space-x-1 ${item?.growth >= 0 ? 'text-success' : 'text-error'}`}>
                <Icon name={item?.growth >= 0 ? 'TrendingUp' : 'TrendingDown'} size={14} />
                <span>{item?.growth > 0 ? '+' : ''}{item?.growth}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RegionalComparison;