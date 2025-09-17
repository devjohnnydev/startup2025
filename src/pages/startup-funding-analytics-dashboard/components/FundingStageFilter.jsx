import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FundingStageFilter = ({ selectedStages, onStageChange, selectedSector, onSectorChange, dateRange, onDateRangeChange, comparisonMode, onComparisonModeChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const fundingStageOptions = [
    { value: 'angel', label: 'Angel' },
    { value: 'seed', label: 'Seed' },
    { value: 'series-a', label: 'Series A' },
    { value: 'series-b', label: 'Series B' },
    { value: 'series-c', label: 'Series C+' },
    { value: 'bridge', label: 'Bridge' },
    { value: 'convertible', label: 'Convertible Note' }
  ];

  const sectorOptions = [
    { value: 'all', label: 'All Sectors' },
    { value: 'fintech', label: 'FinTech' },
    { value: 'healthtech', label: 'HealthTech' },
    { value: 'edtech', label: 'EdTech' },
    { value: 'ecommerce', label: 'E-commerce' },
    { value: 'saas', label: 'SaaS' },
    { value: 'marketplace', label: 'Marketplace' },
    { value: 'mobility', label: 'Mobility' },
    { value: 'agtech', label: 'AgTech' },
    { value: 'proptech', label: 'PropTech' },
    { value: 'cleantech', label: 'CleanTech' }
  ];

  const dateRangeOptions = [
    { value: '1m', label: 'Last Month' },
    { value: '3m', label: 'Last 3 Months' },
    { value: '6m', label: 'Last 6 Months' },
    { value: '12m', label: 'Last 12 Months' },
    { value: '2y', label: 'Last 2 Years' },
    { value: '5y', label: 'Last 5 Years' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const comparisonOptions = [
    { value: 'yoy', label: 'Year over Year' },
    { value: 'qoq', label: 'Quarter over Quarter' },
    { value: 'mom', label: 'Month over Month' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center">
          <Icon name="Filter" size={20} className="mr-2" />
          Funding Analytics Filters
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          className="md:hidden"
        >
          {isExpanded ? 'Hide' : 'Show'} Filters
        </Button>
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ${!isExpanded ? 'hidden md:grid' : ''}`}>
        {/* Funding Stages Multi-Select */}
        <div>
          <Select
            label="Funding Stages"
            options={fundingStageOptions}
            value={selectedStages}
            onChange={onStageChange}
            multiple
            searchable
            placeholder="Select stages..."
            className="w-full"
          />
        </div>

        {/* Sector Filter */}
        <div>
          <Select
            label="Sector"
            options={sectorOptions}
            value={selectedSector}
            onChange={onSectorChange}
            placeholder="Select sector..."
            className="w-full"
          />
        </div>

        {/* Date Range */}
        <div>
          <Select
            label="Date Range"
            options={dateRangeOptions}
            value={dateRange}
            onChange={onDateRangeChange}
            placeholder="Select period..."
            className="w-full"
          />
        </div>

        {/* Comparison Mode */}
        <div>
          <Select
            label="Comparison"
            options={comparisonOptions}
            value={comparisonMode}
            onChange={onComparisonModeChange}
            placeholder="Select comparison..."
            className="w-full"
          />
        </div>
      </div>

      {/* Quick Filter Buttons */}
      <div className={`flex flex-wrap gap-2 mt-4 pt-4 border-t border-border ${!isExpanded ? 'hidden md:flex' : ''}`}>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onStageChange(['angel', 'seed'])}
          className="text-xs"
        >
          Early Stage
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onStageChange(['series-a', 'series-b', 'series-c'])}
          className="text-xs"
        >
          Growth Stage
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onSectorChange('fintech')}
          className="text-xs"
        >
          FinTech Focus
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            onStageChange([]);
            onSectorChange('all');
            onDateRangeChange('12m');
            onComparisonModeChange('yoy');
          }}
          className="text-xs"
        >
          Reset All
        </Button>
      </div>
    </div>
  );
};

export default FundingStageFilter;