import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const PolicyImpactChart = () => {
  const [selectedMetric, setSelectedMetric] = useState('investment');
  const [timeframe, setTimeframe] = useState('12m');

  const chartData = [
    {
      month: 'Jan 2024',
      policyInvestment: 45.2,
      ecosystemOutcome: 62.8,
      jobsCreated: 1250,
      startupsFunded: 28,
      innovationIndex: 74.5
    },
    {
      month: 'Feb 2024',
      policyInvestment: 52.1,
      ecosystemOutcome: 68.3,
      jobsCreated: 1420,
      startupsFunded: 32,
      innovationIndex: 76.2
    },
    {
      month: 'Mar 2024',
      policyInvestment: 48.7,
      ecosystemOutcome: 71.2,
      jobsCreated: 1380,
      startupsFunded: 35,
      innovationIndex: 78.1
    },
    {
      month: 'Apr 2024',
      policyInvestment: 58.3,
      ecosystemOutcome: 75.6,
      jobsCreated: 1650,
      startupsFunded: 41,
      innovationIndex: 79.8
    },
    {
      month: 'May 2024',
      policyInvestment: 61.9,
      ecosystemOutcome: 78.4,
      jobsCreated: 1720,
      startupsFunded: 38,
      innovationIndex: 81.3
    },
    {
      month: 'Jun 2024',
      policyInvestment: 55.4,
      ecosystemOutcome: 82.1,
      jobsCreated: 1580,
      startupsFunded: 44,
      innovationIndex: 83.7
    },
    {
      month: 'Jul 2024',
      policyInvestment: 64.2,
      ecosystemOutcome: 85.3,
      jobsCreated: 1890,
      startupsFunded: 47,
      innovationIndex: 85.2
    },
    {
      month: 'Aug 2024',
      policyInvestment: 67.8,
      ecosystemOutcome: 88.7,
      jobsCreated: 1950,
      startupsFunded: 52,
      innovationIndex: 87.4
    },
    {
      month: 'Sep 2024',
      policyInvestment: 71.3,
      ecosystemOutcome: 91.2,
      jobsCreated: 2100,
      startupsFunded: 49,
      innovationIndex: 89.1
    }
  ];

  const metricOptions = [
    { value: 'investment', label: 'Policy Investment vs Outcomes' },
    { value: 'jobs', label: 'Job Creation Impact' },
    { value: 'startups', label: 'Startup Funding Activity' },
    { value: 'innovation', label: 'Innovation Index Correlation' }
  ];

  const timeframeOptions = [
    { value: '6m', label: 'Last 6 Months' },
    { value: '12m', label: 'Last 12 Months' },
    { value: '24m', label: 'Last 24 Months' }
  ];

  const correlationCoefficient = 0.87;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-modal">
          <p className="font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-muted-foreground">{entry?.name}:</span>
              <span className="font-medium text-foreground">
                {entry?.name?.includes('Investment') || entry?.name?.includes('Outcome') 
                  ? `R$ ${entry?.value}M` 
                  : entry?.name?.includes('Jobs') 
                    ? `${entry?.value?.toLocaleString()}` 
                    : entry?.name?.includes('Startups')
                      ? `${entry?.value}`
                      : `${entry?.value}%`
                }
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Policy Impact Analysis</h3>
          <p className="text-sm text-muted-foreground">
            Correlation coefficient: <span className="font-medium text-accent">{correlationCoefficient}</span>
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Select
            options={metricOptions}
            value={selectedMetric}
            onChange={setSelectedMetric}
            className="w-48"
          />
          <Select
            options={timeframeOptions}
            value={timeframe}
            onChange={setTimeframe}
            className="w-36"
          />
          <div className="flex items-center space-x-2">
            <Icon name="Download" size={16} className="text-muted-foreground cursor-pointer hover:text-foreground" />
            <Icon name="Share2" size={16} className="text-muted-foreground cursor-pointer hover:text-foreground" />
          </div>
        </div>
      </div>

      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          {selectedMetric === 'investment' ? (
            <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                yAxisId="left"
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                label={{ value: 'Investment (R$ M)', angle: -90, position: 'insideLeft' }}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                label={{ value: 'Outcome Score', angle: 90, position: 'insideRight' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar 
                yAxisId="left"
                dataKey="policyInvestment" 
                fill="var(--color-primary)" 
                name="Policy Investment"
                opacity={0.7}
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="ecosystemOutcome" 
                stroke="var(--color-accent)" 
                strokeWidth={3}
                name="Ecosystem Outcome"
                dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 4 }}
              />
            </ComposedChart>
          ) : selectedMetric === 'jobs' ? (
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                label={{ value: 'Jobs Created', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="jobsCreated" 
                stroke="var(--color-success)" 
                strokeWidth={3}
                name="Jobs Created"
                dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          ) : selectedMetric === 'startups' ? (
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                label={{ value: 'Startups Funded', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="startupsFunded" 
                stroke="var(--color-secondary)" 
                strokeWidth={3}
                name="Startups Funded"
                dot={{ fill: 'var(--color-secondary)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          ) : (
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                label={{ value: 'Innovation Index', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="innovationIndex" 
                stroke="var(--color-warning)" 
                strokeWidth={3}
                name="Innovation Index"
                dot={{ fill: 'var(--color-warning)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-sm font-medium text-foreground">Positive Correlation</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Strong positive correlation between policy investment and ecosystem outcomes
          </p>
        </div>
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Target" size={16} className="text-accent" />
            <span className="text-sm font-medium text-foreground">Target Achievement</span>
          </div>
          <p className="text-xs text-muted-foreground">
            87% of policy targets achieved in current period
          </p>
        </div>
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Clock" size={16} className="text-warning" />
            <span className="text-sm font-medium text-foreground">Impact Lag</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Average 2.3 months delay between policy implementation and measurable impact
          </p>
        </div>
      </div>
    </div>
  );
};

export default PolicyImpactChart;