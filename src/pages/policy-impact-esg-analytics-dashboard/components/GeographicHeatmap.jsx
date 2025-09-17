import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const GeographicHeatmap = () => {
  const [selectedMetric, setSelectedMetric] = useState('policy-impact');
  const [selectedPeriod, setSelectedPeriod] = useState('current');

  const stateData = [
    {
      state: 'São Paulo',
      abbreviation: 'SP',
      policyImpact: 92,
      fundingConcentration: 45.2,
      jobsCreated: 12500,
      startupDensity: 8.7,
      demographics: { population: 46649132, gdp: 2377.639 },
      coordinates: { lat: -23.5505, lng: -46.6333 }
    },
    {
      state: 'Rio de Janeiro',
      abbreviation: 'RJ',
      policyImpact: 78,
      fundingConcentration: 18.3,
      jobsCreated: 5200,
      startupDensity: 4.2,
      demographics: { population: 17463349, gdp: 758.859 },
      coordinates: { lat: -22.9068, lng: -43.1729 }
    },
    {
      state: 'Minas Gerais',
      abbreviation: 'MG',
      policyImpact: 71,
      fundingConcentration: 12.1,
      jobsCreated: 3800,
      startupDensity: 3.1,
      demographics: { population: 21411923, gdp: 681.464 },
      coordinates: { lat: -19.8157, lng: -43.9542 }
    },
    {
      state: 'Rio Grande do Sul',
      abbreviation: 'RS',
      policyImpact: 68,
      fundingConcentration: 8.7,
      jobsCreated: 2900,
      startupDensity: 2.8,
      demographics: { population: 11466630, gdp: 470.942 },
      coordinates: { lat: -30.0346, lng: -51.2177 }
    },
    {
      state: 'Paraná',
      abbreviation: 'PR',
      policyImpact: 65,
      fundingConcentration: 6.4,
      jobsCreated: 2400,
      startupDensity: 2.3,
      demographics: { population: 11597484, gdp: 487.931 },
      coordinates: { lat: -25.4284, lng: -49.2733 }
    },
    {
      state: 'Santa Catarina',
      abbreviation: 'SC',
      policyImpact: 73,
      fundingConcentration: 5.8,
      jobsCreated: 2100,
      startupDensity: 3.4,
      demographics: { population: 7338473, gdp: 349.275 },
      coordinates: { lat: -27.2423, lng: -50.2189 }
    },
    {
      state: 'Bahia',
      abbreviation: 'BA',
      policyImpact: 58,
      fundingConcentration: 3.2,
      jobsCreated: 1600,
      startupDensity: 1.4,
      demographics: { population: 14985284, gdp: 305.321 },
      coordinates: { lat: -12.9714, lng: -38.5014 }
    },
    {
      state: 'Pernambuco',
      abbreviation: 'PE',
      policyImpact: 62,
      fundingConcentration: 2.9,
      jobsCreated: 1400,
      startupDensity: 1.8,
      demographics: { population: 9674793, gdp: 197.922 },
      coordinates: { lat: -8.0476, lng: -34.8770 }
    }
  ];

  const metricOptions = [
    { value: 'policy-impact', label: 'Policy Impact Score' },
    { value: 'funding-concentration', label: 'Funding Concentration' },
    { value: 'jobs-created', label: 'Jobs Created' },
    { value: 'startup-density', label: 'Startup Density' }
  ];

  const periodOptions = [
    { value: 'current', label: 'Current Period' },
    { value: 'previous', label: 'Previous Period' },
    { value: 'comparison', label: 'Year-over-Year' }
  ];

  const getIntensityColor = (value, metric) => {
    let intensity;
    switch (metric) {
      case 'policy-impact':
        intensity = value / 100;
        break;
      case 'funding-concentration':
        intensity = value / 50;
        break;
      case 'jobs-created':
        intensity = value / 15000;
        break;
      case 'startup-density':
        intensity = value / 10;
        break;
      default:
        intensity = 0.5;
    }
    
    intensity = Math.min(Math.max(intensity, 0), 1);
    
    if (intensity >= 0.8) return 'bg-success';
    if (intensity >= 0.6) return 'bg-accent';
    if (intensity >= 0.4) return 'bg-warning';
    if (intensity >= 0.2) return 'bg-error/60';
    return 'bg-muted';
  };

  const getMetricValue = (state, metric) => {
    switch (metric) {
      case 'policy-impact':
        return `${state?.policyImpact}%`;
      case 'funding-concentration':
        return `${state?.fundingConcentration}%`;
      case 'jobs-created':
        return state?.jobsCreated?.toLocaleString();
      case 'startup-density':
        return `${state?.startupDensity}/1k`;
      default:
        return '';
    }
  };

  const getMetricLabel = (metric) => {
    switch (metric) {
      case 'policy-impact':
        return 'Policy Impact Score';
      case 'funding-concentration':
        return 'Funding Share';
      case 'jobs-created':
        return 'Jobs Created';
      case 'startup-density':
        return 'Startups per 1k people';
      default:
        return '';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Geographic Impact Distribution</h3>
          <p className="text-sm text-muted-foreground">Policy effectiveness across Brazilian states</p>
        </div>
        <div className="flex items-center space-x-4">
          <Select
            options={metricOptions}
            value={selectedMetric}
            onChange={setSelectedMetric}
            className="w-48"
          />
          <Select
            options={periodOptions}
            value={selectedPeriod}
            onChange={setSelectedPeriod}
            className="w-36"
          />
        </div>
      </div>
      {/* Map Visualization */}
      <div className="mb-6">
        <div className="bg-muted/30 rounded-lg p-6 min-h-96 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <iframe
              width="100%"
              height="100%"
              loading="lazy"
              title="Brazil Policy Impact Map"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=-14.2350,-51.9253&z=4&output=embed"
              className="rounded-lg"
            />
          </div>
          
          {/* Overlay with state indicators */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="relative w-full h-full">
              {stateData?.slice(0, 6)?.map((state, index) => (
                <div
                  key={state?.abbreviation}
                  className={`absolute w-4 h-4 rounded-full border-2 border-white shadow-lg pointer-events-auto cursor-pointer ${getIntensityColor(
                    selectedMetric === 'policy-impact' ? state?.policyImpact :
                    selectedMetric === 'funding-concentration' ? state?.fundingConcentration :
                    selectedMetric === 'jobs-created' ? state?.jobsCreated :
                    state?.startupDensity,
                    selectedMetric
                  )}`}
                  style={{
                    left: `${20 + (index % 3) * 30}%`,
                    top: `${20 + Math.floor(index / 3) * 40}%`
                  }}
                  title={`${state?.state}: ${getMetricValue(state, selectedMetric)}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* State Rankings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-medium text-foreground">State Rankings - {getMetricLabel(selectedMetric)}</h4>
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full" />
              <span>High</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full" />
              <span>Good</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full" />
              <span>Medium</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-error/60 rounded-full" />
              <span>Low</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {stateData?.map((state, index) => (
            <div key={state?.abbreviation} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg text-sm font-medium text-primary">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium text-foreground">{state?.state}</p>
                  <p className="text-sm text-muted-foreground">
                    Pop: {(state?.demographics?.population / 1000000)?.toFixed(1)}M | 
                    GDP: R$ {state?.demographics?.gdp}B
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-foreground">{getMetricValue(state, selectedMetric)}</p>
                <div className={`w-2 h-2 rounded-full ml-auto mt-1 ${getIntensityColor(
                  selectedMetric === 'policy-impact' ? state?.policyImpact :
                  selectedMetric === 'funding-concentration' ? state?.fundingConcentration :
                  selectedMetric === 'jobs-created' ? state?.jobsCreated :
                  state?.startupDensity,
                  selectedMetric
                )}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Summary Statistics */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="MapPin" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Geographic Coverage</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Policy programs active in 26 states + Federal District
          </p>
        </div>
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Users" size={16} className="text-accent" />
            <span className="text-sm font-medium text-foreground">Population Impact</span>
          </div>
          <p className="text-xs text-muted-foreground">
            142.8M people in policy-covered regions
          </p>
        </div>
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-sm font-medium text-foreground">Regional Growth</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Average 23% improvement in policy effectiveness
          </p>
        </div>
      </div>
    </div>
  );
};

export default GeographicHeatmap;