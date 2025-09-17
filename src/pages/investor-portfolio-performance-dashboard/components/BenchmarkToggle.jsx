import React from 'react';

import Icon from '../../../components/AppIcon';

const BenchmarkToggle = ({ selectedBenchmark, onBenchmarkChange }) => {
  const benchmarkOptions = [
    { 
      value: 'market-index', 
      label: 'Market Index',
      description: 'IBOVESPA & NASDAQ comparison',
      icon: 'TrendingUp'
    },
    { 
      value: 'peer-funds', 
      label: 'Peer Funds',
      description: 'Similar VC funds in Brazil',
      icon: 'Users'
    },
    { 
      value: 'custom', 
      label: 'Custom',
      description: 'Define custom benchmark',
      icon: 'Settings'
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center">
          <Icon name="BarChart3" size={18} className="text-secondary" />
        </div>
        <h3 className="text-sm font-medium text-foreground">Benchmark Comparison</h3>
      </div>
      <div className="space-y-2">
        {benchmarkOptions?.map((option) => (
          <button
            key={option?.value}
            onClick={() => onBenchmarkChange(option?.value)}
            className={`
              w-full flex items-center space-x-3 p-3 rounded-lg border transition-smooth text-left
              ${selectedBenchmark === option?.value
                ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-muted-foreground hover:bg-muted/50'
              }
            `}
          >
            <Icon 
              name={option?.icon} 
              size={16} 
              className={selectedBenchmark === option?.value ? 'text-primary' : 'text-muted-foreground'} 
            />
            <div className="flex-1">
              <div className="text-sm font-medium">{option?.label}</div>
              <div className="text-xs text-muted-foreground">{option?.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default BenchmarkToggle;