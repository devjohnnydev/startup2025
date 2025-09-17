import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WaterfallChart = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('ytd');

  const waterfallData = [
    { name: 'Starting Value', value: 450, cumulative: 450, type: 'start', color: '#6B7280' },
    { name: 'New Investments', value: 85, cumulative: 535, type: 'positive', color: '#059669' },
    { name: 'Realized Gains', value: 124, cumulative: 659, type: 'positive', color: '#10B981' },
    { name: 'Unrealized Gains', value: 67, cumulative: 726, type: 'positive', color: '#34D399' },
    { name: 'Management Fees', value: -12, cumulative: 714, type: 'negative', color: '#DC2626' },
    { name: 'Write-downs', value: -28, cumulative: 686, type: 'negative', color: '#EF4444' },
    { name: 'Distributions', value: -45, cumulative: 641, type: 'negative', color: '#F87171' },
    { name: 'FX Impact', value: 8, cumulative: 649, type: 'positive', color: '#3B82F6' },
    { name: 'Current Value', value: 649, cumulative: 649, type: 'end', color: '#1E3A8A' }
  ];

  const periodOptions = [
    { value: 'ytd', label: 'YTD' },
    { value: '1y', label: '1 Year' },
    { value: '3y', label: '3 Years' },
    { value: 'itd', label: 'Since Inception' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-modal">
          <div className="font-medium text-foreground">{label}</div>
          <div className="text-sm text-muted-foreground mt-1">
            <div>Change: R$ {Math.abs(data?.value)}M</div>
            <div>Cumulative: R$ {data?.cumulative}M</div>
            <div>Type: {data?.type}</div>
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomBar = (props) => {
    const { fill, payload, x, y, width, height } = props;
    
    if (payload?.type === 'start' || payload?.type === 'end') {
      return <rect x={x} y={y} width={width} height={height} fill={fill} />;
    }
    
    // For positive/negative changes, show from baseline
    const baselineY = payload?.type === 'positive' ? y + height : y;
    const barHeight = Math.abs(height);
    
    return (
      <rect 
        x={x} 
        y={payload?.type === 'positive' ? baselineY - barHeight : baselineY} 
        width={width} 
        height={barHeight} 
        fill={fill} 
      />
    );
  };

  const getNetChange = () => {
    const start = waterfallData?.[0]?.value;
    const end = waterfallData?.[waterfallData?.length - 1]?.value;
    return end - start;
  };

  const getNetChangePercentage = () => {
    const start = waterfallData?.[0]?.value;
    const netChange = getNetChange();
    return ((netChange / start) * 100)?.toFixed(1);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="BarChart4" size={18} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Portfolio Value Waterfall</h3>
            <p className="text-sm text-muted-foreground">Value changes and contribution analysis</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {periodOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={selectedPeriod === option?.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedPeriod(option?.value)}
              className="text-xs"
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-muted/30 rounded-lg">
          <div className="text-2xl font-bold text-foreground">R$ 450M</div>
          <div className="text-sm text-muted-foreground">Starting Value</div>
        </div>
        <div className="text-center p-4 bg-success/10 rounded-lg">
          <div className="text-2xl font-bold text-success">+R$ {getNetChange()}M</div>
          <div className="text-sm text-muted-foreground">Net Change</div>
          <div className="text-xs text-success">+{getNetChangePercentage()}%</div>
        </div>
        <div className="text-center p-4 bg-primary/10 rounded-lg">
          <div className="text-2xl font-bold text-primary">R$ 649M</div>
          <div className="text-sm text-muted-foreground">Current Value</div>
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={waterfallData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="name" 
              angle={-45}
              textAnchor="end"
              height={80}
              fontSize={12}
              stroke="#6B7280"
            />
            <YAxis 
              tickFormatter={(value) => `R$ ${value}M`}
              stroke="#6B7280"
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={450} stroke="#D97706" strokeDasharray="5 5" />
            <Bar 
              dataKey="value" 
              shape={<CustomBar />}
            >
              {waterfallData?.map((entry, index) => (
                <Bar key={`bar-${index}`} fill={entry?.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Positive Contributors</h4>
            <div className="space-y-2">
              {waterfallData?.filter(d => d?.type === 'positive')?.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-success" />
                    <span className="text-sm text-muted-foreground">{item?.name}</span>
                  </div>
                  <span className="text-sm font-medium text-success">+R$ {item?.value}M</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Negative Contributors</h4>
            <div className="space-y-2">
              {waterfallData?.filter(d => d?.type === 'negative')?.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-error" />
                    <span className="text-sm text-muted-foreground">{item?.name}</span>
                  </div>
                  <span className="text-sm font-medium text-error">R$ {item?.value}M</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterfallChart;