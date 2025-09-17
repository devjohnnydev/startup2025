import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PolicyTimelineControl = ({ onTimelineChange, onExportReport }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('current');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(8); // September 2024

  const timelinePeriods = [
    { id: 'pre-policy', label: 'Pre-Policy', range: 'Jan 2022 - Dec 2022', color: 'bg-muted' },
    { id: 'implementation', label: 'Implementation', range: 'Jan 2023 - Jun 2023', color: 'bg-warning' },
    { id: 'early-impact', label: 'Early Impact', range: 'Jul 2023 - Dec 2023', color: 'bg-accent' },
    { id: 'current', label: 'Current Period', range: 'Jan 2024 - Sep 2024', color: 'bg-success' }
  ];

  const months = [
    'Jan 2024', 'Feb 2024', 'Mar 2024', 'Apr 2024', 'May 2024', 'Jun 2024',
    'Jul 2024', 'Aug 2024', 'Sep 2024'
  ];

  const handlePeriodChange = (periodId) => {
    setSelectedPeriod(periodId);
    onTimelineChange?.(periodId);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      // Simulate timeline progression
      const interval = setInterval(() => {
        setCurrentMonth(prev => {
          if (prev >= months?.length - 1) {
            setIsPlaying(false);
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    }
  };

  const handleSliderChange = (event) => {
    const value = parseInt(event?.target?.value);
    setCurrentMonth(value);
    onTimelineChange?.(months?.[value]);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Policy Timeline Control</h3>
          <p className="text-sm text-muted-foreground">Navigate through policy implementation phases</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            onClick={onExportReport}
          >
            Export Report
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Share2"
          >
            Share Analysis
          </Button>
        </div>
      </div>
      {/* Period Selection */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-3">Policy Phases</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {timelinePeriods?.map((period) => (
            <button
              key={period?.id}
              onClick={() => handlePeriodChange(period?.id)}
              className={`p-4 rounded-lg border transition-all duration-200 text-left ${
                selectedPeriod === period?.id
                  ? 'border-primary bg-primary/5 shadow-sm'
                  : 'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center space-x-2 mb-2">
                <div className={`w-3 h-3 rounded-full ${period?.color}`} />
                <span className="font-medium text-foreground">{period?.label}</span>
              </div>
              <p className="text-xs text-muted-foreground">{period?.range}</p>
            </button>
          ))}
        </div>
      </div>
      {/* Timeline Scrubber */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium text-foreground">Monthly Timeline</h4>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName={isPlaying ? "Pause" : "Play"}
              onClick={handlePlayPause}
            />
            <span className="text-sm text-muted-foreground">{months?.[currentMonth]}</span>
          </div>
        </div>
        
        <div className="relative">
          <input
            type="range"
            min="0"
            max={months?.length - 1}
            value={currentMonth}
            onChange={handleSliderChange}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${(currentMonth / (months?.length - 1)) * 100}%, var(--color-muted) ${(currentMonth / (months?.length - 1)) * 100}%, var(--color-muted) 100%)`
            }}
          />
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>Jan 2024</span>
            <span>May 2024</span>
            <span>Sep 2024</span>
          </div>
        </div>
      </div>
      {/* Key Milestones */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-foreground">Key Policy Milestones</h4>
        <div className="space-y-3">
          {[
            {
              date: 'Jan 2024',
              title: 'Startup Brasil 2.0 Launch',
              description: 'R$ 2.5B funding program initiated',
              status: 'completed',
              impact: '+15% startup registrations'
            },
            {
              date: 'Mar 2024',
              title: 'Tax Incentive Expansion',
              description: 'Extended benefits to Series A startups',
              status: 'completed',
              impact: '+28% Series A funding'
            },
            {
              date: 'Jun 2024',
              title: 'ESG Compliance Framework',
              description: 'Mandatory ESG reporting for funded startups',
              status: 'completed',
              impact: '+42% ESG compliance'
            },
            {
              date: 'Sep 2024',
              title: 'International Partnership Program',
              description: 'Cross-border investment facilitation',
              status: 'active',
              impact: 'In progress'
            }
          ]?.map((milestone, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 bg-muted/30 rounded-lg">
              <div className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${
                milestone?.status === 'completed' ? 'bg-success' : 
                milestone?.status === 'active' ? 'bg-warning' : 'bg-muted'
              }`} />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h5 className="font-medium text-foreground">{milestone?.title}</h5>
                  <span className="text-xs text-muted-foreground">{milestone?.date}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{milestone?.description}</p>
                <div className="flex items-center space-x-2">
                  <Icon name="TrendingUp" size={14} className="text-accent" />
                  <span className="text-xs font-medium text-accent">{milestone?.impact}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Timeline Statistics */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Active Policies</span>
          </div>
          <p className="text-2xl font-bold text-foreground">12</p>
          <p className="text-xs text-muted-foreground">Currently implemented</p>
        </div>
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Clock" size={16} className="text-accent" />
            <span className="text-sm font-medium text-foreground">Avg. Implementation</span>
          </div>
          <p className="text-2xl font-bold text-foreground">4.2</p>
          <p className="text-xs text-muted-foreground">Months to full impact</p>
        </div>
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Target" size={16} className="text-success" />
            <span className="text-sm font-medium text-foreground">Success Rate</span>
          </div>
          <p className="text-2xl font-bold text-foreground">87%</p>
          <p className="text-xs text-muted-foreground">Policies meeting targets</p>
        </div>
      </div>
    </div>
  );
};

export default PolicyTimelineControl;