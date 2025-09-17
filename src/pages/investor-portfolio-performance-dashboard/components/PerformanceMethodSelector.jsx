import React from 'react';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const PerformanceMethodSelector = ({ selectedMethod, onMethodChange }) => {
  const methodOptions = [
    { 
      value: 'irr', 
      label: 'IRR (Internal Rate of Return)',
      description: 'Time-weighted return calculation'
    },
    { 
      value: 'moic', 
      label: 'MOIC (Multiple on Invested Capital)',
      description: 'Total value multiple of investment'
    },
    { 
      value: 'cash-on-cash', 
      label: 'Cash-on-Cash Return',
      description: 'Realized cash returns only'
    },
    { 
      value: 'tvpi', 
      label: 'TVPI (Total Value to Paid-In)',
      description: 'Total portfolio value ratio'
    }
  ];

  const getCurrentMethodInfo = () => {
    const method = methodOptions?.find(m => m?.value === selectedMethod);
    return method || methodOptions?.[0];
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
          <Icon name="Calculator" size={18} className="text-warning" />
        </div>
        <h3 className="text-sm font-medium text-foreground">Performance Method</h3>
      </div>
      <Select
        options={methodOptions}
        value={selectedMethod}
        onChange={onMethodChange}
        placeholder="Select calculation method"
        className="w-full"
      />
      <div className="mt-3 p-3 bg-muted/30 rounded-lg">
        <div className="text-xs text-muted-foreground">
          <div className="font-medium text-foreground mb-1">
            {getCurrentMethodInfo()?.label}
          </div>
          <div>{getCurrentMethodInfo()?.description}</div>
        </div>
        
        <div className="mt-2 pt-2 border-t border-border/50">
          <div className="flex items-center justify-between text-xs">
            <span>Current Value:</span>
            <span className="font-medium text-foreground">
              {selectedMethod === 'irr' ? '24.7%' :
               selectedMethod === 'moic' ? '2.8x' :
               selectedMethod === 'cash-on-cash' ? '18.3%' : '3.2x'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceMethodSelector;