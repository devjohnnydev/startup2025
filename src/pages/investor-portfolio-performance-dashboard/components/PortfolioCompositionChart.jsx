import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import Icon from '../../../components/AppIcon';

const PortfolioCompositionChart = () => {
  const compositionData = [
    { name: 'Fintech', value: 28.5, amount: 'R$ 146M', companies: 12, color: '#1E3A8A' },
    { name: 'E-commerce', value: 22.3, amount: 'R$ 114M', companies: 8, color: '#3B82F6' },
    { name: 'Healthtech', value: 18.7, amount: 'R$ 96M', companies: 6, color: '#059669' },
    { name: 'Edtech', value: 12.1, amount: 'R$ 62M', companies: 7, color: '#10B981' },
    { name: 'Logistics', value: 9.8, amount: 'R$ 50M', companies: 5, color: '#D97706' },
    { name: 'Agtech', value: 5.2, amount: 'R$ 27M', companies: 4, color: '#DC2626' },
    { name: 'Others', value: 3.4, amount: 'R$ 17M', companies: 5, color: '#6B7280' }
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-modal">
          <div className="font-medium text-foreground">{data?.name}</div>
          <div className="text-sm text-muted-foreground mt-1">
            <div>Value: {data?.amount}</div>
            <div>Percentage: {data?.value}%</div>
            <div>Companies: {data?.companies}</div>
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }) => {
    return (
      <div className="grid grid-cols-2 gap-2 mt-4">
        {payload?.map((entry, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: entry?.color }}
            />
            <span className="text-xs text-muted-foreground">{entry?.value}</span>
            <span className="text-xs font-medium text-foreground ml-auto">
              {compositionData?.find(d => d?.name === entry?.value)?.value}%
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="PieChart" size={18} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Portfolio Composition</h3>
            <p className="text-sm text-muted-foreground">By sector allocation</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-sm text-muted-foreground">Total AUM</div>
            <div className="text-lg font-bold text-foreground">R$ 512M</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">Companies</div>
            <div className="text-lg font-bold text-foreground">47</div>
          </div>
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={compositionData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={2}
              dataKey="value"
            >
              {compositionData?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry?.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">28.5%</div>
            <div className="text-sm text-muted-foreground">Top Sector</div>
            <div className="text-xs text-muted-foreground">Fintech</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary">R$ 146M</div>
            <div className="text-sm text-muted-foreground">Largest Allocation</div>
            <div className="text-xs text-muted-foreground">12 companies</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">7</div>
            <div className="text-sm text-muted-foreground">Sectors</div>
            <div className="text-xs text-muted-foreground">Diversified</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioCompositionChart;