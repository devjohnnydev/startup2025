import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const TimeHorizonPicker = ({ selectedHorizon, onHorizonChange }) => {
  const horizonOptions = [
    { value: '1Y', label: '1 Year', months: 12 },
    { value: '3Y', label: '3 Years', months: 36 },
    { value: '5Y', label: '5 Years', months: 60 },
    { value: '10Y', label: '10 Years', months: 120 },
    { value: 'ITD', label: 'Inception to Date', months: null }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="Calendar" size={18} className="text-accent" />
        </div>
        <h3 className="text-sm font-medium text-foreground">Time Horizon</h3>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {horizonOptions?.map((option) => (
          <Button
            key={option?.value}
            variant={selectedHorizon === option?.value ? 'default' : 'outline'}
            size="sm"
            onClick={() => onHorizonChange(option?.value)}
            className="text-xs"
          >
            {option?.label}
          </Button>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-border">
        <div className="text-xs text-muted-foreground">
          <div className="flex items-center justify-between">
            <span>Period Start:</span>
            <span className="font-medium">
              {selectedHorizon === 'ITD' ? 'Jan 2019' : 
               selectedHorizon === '1Y' ? 'Sep 2024' :
               selectedHorizon === '3Y' ? 'Sep 2022' :
               selectedHorizon === '5Y' ? 'Sep 2020' : 'Sep 2015'}
            </span>
          </div>
          <div className="flex items-center justify-between mt-1">
            <span>Data Points:</span>
            <span className="font-medium">
              {selectedHorizon === 'ITD' ? '69' :
               selectedHorizon === '1Y' ? '12' :
               selectedHorizon === '3Y' ? '36' :
               selectedHorizon === '5Y' ? '60' : '120'} months
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeHorizonPicker;