import React, { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RiskReturnScatterPlot = () => {
  const [selectedView, setSelectedView] = useState('all');

  const scatterData = [
    { name: 'NuBank', risk: 15.2, return: 45.8, sector: 'Fintech', stage: 'Series D', size: 85, color: '#1E3A8A' },
    { name: 'Mercado Livre', risk: 22.1, return: 38.4, sector: 'E-commerce', stage: 'Public', size: 120, color: '#3B82F6' },
    { name: 'Stone', risk: 28.5, return: 52.3, sector: 'Fintech', stage: 'Public', size: 95, color: '#1E3A8A' },
    { name: 'iFood', risk: 18.7, return: 41.2, sector: 'E-commerce', stage: 'Series F', size: 110, color: '#3B82F6' },
    { name: 'Gympass', risk: 25.3, return: 28.9, sector: 'Healthtech', stage: 'Series E', size: 75, color: '#059669' },
    { name: 'Loft', risk: 35.2, return: 15.6, sector: 'Proptech', stage: 'Series C', size: 60, color: '#D97706' },
    { name: 'Creditas', risk: 31.8, return: 22.4, sector: 'Fintech', stage: 'Series D', size: 70, color: '#1E3A8A' },
    { name: 'Loggi', risk: 42.1, return: 8.3, sector: 'Logistics', stage: 'Series B', size: 45, color: '#DC2626' },
    { name: 'Arco Educação', risk: 26.4, return: 35.7, sector: 'Edtech', stage: 'Public', size: 80, color: '#10B981' },
    { name: 'Movile', risk: 20.9, return: 44.1, sector: 'Mobile', stage: 'Series E', size: 90, color: '#6B7280' },
    { name: 'Ebanx', risk: 24.6, return: 39.8, sector: 'Fintech', stage: 'Series C', size: 65, color: '#1E3A8A' },
    { name: 'Vtex', risk: 29.3, return: 31.5, sector: 'E-commerce', stage: 'Public', size: 85, color: '#3B82F6' },
    { name: 'Dasa', risk: 33.7, return: 18.2, sector: 'Healthtech', stage: 'Public', size: 70, color: '#059669' },
    { name: 'Quinto Andar', risk: 38.9, return: 12.7, sector: 'Proptech', stage: 'Series E', size: 55, color: '#D97706' },
    { name: 'Conta Azul', risk: 27.8, return: 33.4, sector: 'Fintech', stage: 'Series C', size: 60, color: '#1E3A8A' }
  ];

  const viewOptions = [
    { value: 'all', label: 'All Investments' },
    { value: 'fintech', label: 'Fintech Only' },
    { value: 'public', label: 'Public Companies' },
    { value: 'high-performers', label: 'Top Quartile' }
  ];

  const getFilteredData = () => {
    switch (selectedView) {
      case 'fintech':
        return scatterData?.filter(d => d?.sector === 'Fintech');
      case 'public':
        return scatterData?.filter(d => d?.stage === 'Public');
      case 'high-performers':
        return scatterData?.filter(d => d?.return > 35);
      default:
        return scatterData;
    }
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-modal">
          <div className="font-medium text-foreground">{data?.name}</div>
          <div className="text-sm text-muted-foreground mt-1">
            <div>Return: {data?.return}%</div>
            <div>Risk: {data?.risk}%</div>
            <div>Sector: {data?.sector}</div>
            <div>Stage: {data?.stage}</div>
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomDot = (props) => {
    const { cx, cy, payload } = props;
    return (
      <circle
        cx={cx}
        cy={cy}
        r={payload?.size / 10}
        fill={payload?.color}
        fillOpacity={0.7}
        stroke={payload?.color}
        strokeWidth={2}
        className="hover:fill-opacity-100 cursor-pointer transition-all"
      />
    );
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Scatter" size={18} className="text-secondary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Risk-Return Analysis</h3>
            <p className="text-sm text-muted-foreground">Portfolio positioning by risk and return</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {viewOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={selectedView === option?.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedView(option?.value)}
              className="text-xs"
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart data={getFilteredData()}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              type="number" 
              dataKey="risk" 
              name="Risk (%)"
              domain={[10, 45]}
              tickFormatter={(value) => `${value}%`}
              stroke="#6B7280"
            />
            <YAxis 
              type="number" 
              dataKey="return" 
              name="Return (%)"
              domain={[0, 60]}
              tickFormatter={(value) => `${value}%`}
              stroke="#6B7280"
            />
            <ReferenceLine x={25} stroke="#D97706" strokeDasharray="5 5" />
            <ReferenceLine y={30} stroke="#D97706" strokeDasharray="5 5" />
            <Tooltip content={<CustomTooltip />} />
            <Scatter 
              dataKey="return" 
              shape={<CustomDot />}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-success">High Return</div>
            <div className="text-sm text-muted-foreground">Low Risk</div>
            <div className="text-xs text-muted-foreground">6 companies</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-primary">High Return</div>
            <div className="text-sm text-muted-foreground">High Risk</div>
            <div className="text-xs text-muted-foreground">4 companies</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-warning">Low Return</div>
            <div className="text-sm text-muted-foreground">Low Risk</div>
            <div className="text-xs text-muted-foreground">3 companies</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-error">Low Return</div>
            <div className="text-sm text-muted-foreground">High Risk</div>
            <div className="text-xs text-muted-foreground">2 companies</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskReturnScatterPlot;