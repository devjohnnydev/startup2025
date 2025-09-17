import React from 'react';
import Icon from '../../../components/AppIcon';

const ESGScoreBreakdown = () => {
  const esgData = [
    {
      category: 'Environmental',
      score: 78,
      status: 'good',
      metrics: [
        { name: 'Carbon Footprint Reduction', value: 85, target: 80 },
        { name: 'Renewable Energy Usage', value: 72, target: 75 },
        { name: 'Waste Management', value: 76, target: 70 }
      ],
      recommendations: [
        'Increase renewable energy partnerships',
        'Implement carbon offset programs'
      ]
    },
    {
      category: 'Social',
      score: 82,
      status: 'excellent',
      metrics: [
        { name: 'Job Creation Impact', value: 88, target: 85 },
        { name: 'Diversity & Inclusion', value: 79, target: 75 },
        { name: 'Community Investment', value: 80, target: 80 }
      ],
      recommendations: [
        'Expand diversity training programs',
        'Increase community outreach initiatives'
      ]
    },
    {
      category: 'Governance',
      score: 74,
      status: 'warning',
      metrics: [
        { name: 'Transparency Score', value: 76, target: 80 },
        { name: 'Compliance Rate', value: 71, target: 85 },
        { name: 'Ethical Standards', value: 75, target: 75 }
      ],
      recommendations: [
        'Enhance reporting transparency',
        'Strengthen compliance monitoring',
        'Update ethical guidelines'
      ]
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-accent';
      case 'warning': return 'text-warning';
      case 'poor': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'excellent': return 'CheckCircle';
      case 'good': return 'CheckCircle2';
      case 'warning': return 'AlertTriangle';
      case 'poor': return 'XCircle';
      default: return 'Circle';
    }
  };

  const getProgressColor = (value, target) => {
    if (value >= target) return 'bg-success';
    if (value >= target * 0.8) return 'bg-warning';
    return 'bg-error';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">ESG Score Breakdown</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Info" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Updated 2h ago</span>
        </div>
      </div>
      <div className="space-y-6">
        {esgData?.map((category) => (
          <div key={category?.category} className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Icon 
                  name={getStatusIcon(category?.status)} 
                  size={20} 
                  className={getStatusColor(category?.status)} 
                />
                <div>
                  <h4 className="font-medium text-foreground">{category?.category}</h4>
                  <p className="text-sm text-muted-foreground">Overall Score</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-foreground">{category?.score}</p>
                <p className="text-sm text-muted-foreground">/ 100</p>
              </div>
            </div>

            <div className="space-y-3">
              {category?.metrics?.map((metric) => (
                <div key={metric?.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{metric?.name}</span>
                    <span className="font-medium text-foreground">
                      {metric?.value}% / {metric?.target}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(metric?.value, metric?.target)}`}
                      style={{ width: `${Math.min(metric?.value, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-muted/50 rounded-lg p-4">
              <h5 className="text-sm font-medium text-foreground mb-2">Recommendations</h5>
              <ul className="space-y-1">
                {category?.recommendations?.map((rec, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                    <Icon name="ArrowRight" size={14} className="mt-0.5 flex-shrink-0" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ESGScoreBreakdown;