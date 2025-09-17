import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const PortfolioSelector = ({ selectedPortfolio, onPortfolioChange }) => {
  const portfolioOptions = [
    { value: 'all', label: 'All Portfolios' },
    { value: 'tech-fund-i', label: 'Tech Fund I - R$ 150M' },
    { value: 'latam-ventures', label: 'LatAm Ventures - R$ 85M' },
    { value: 'seed-accelerator', label: 'Seed Accelerator - R$ 45M' },
    { value: 'growth-equity', label: 'Growth Equity - R$ 220M' },
    { value: 'angel-syndicate', label: 'Angel Syndicate - R$ 12M' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Briefcase" size={18} className="text-primary" />
        </div>
        <h3 className="text-sm font-medium text-foreground">Portfolio Selection</h3>
      </div>
      
      <Select
        options={portfolioOptions}
        value={selectedPortfolio}
        onChange={onPortfolioChange}
        placeholder="Select portfolio"
        className="w-full"
      />
      
      <div className="mt-3 text-xs text-muted-foreground">
        <div className="flex items-center justify-between">
          <span>Active Investments:</span>
          <span className="font-medium">47</span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <span>Total AUM:</span>
          <span className="font-medium">R$ 512M</span>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSelector;