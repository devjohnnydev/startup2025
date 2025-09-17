import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const InvestmentHeatmap = ({ data }) => {
  const [selectedSector, setSelectedSector] = useState('all');
  const [hoveredState, setHoveredState] = useState(null);

  const sectors = [
    { value: 'all', label: 'Todos os Setores' },
    { value: 'fintech', label: 'Fintech' },
    { value: 'healthtech', label: 'Healthtech' },
    { value: 'edtech', label: 'Edtech' },
    { value: 'agtech', label: 'Agtech' },
    { value: 'proptech', label: 'Proptech' }
  ];

  const getIntensityColor = (value, maxValue) => {
    const intensity = value / maxValue;
    if (intensity >= 0.8) return 'bg-primary';
    if (intensity >= 0.6) return 'bg-primary/80';
    if (intensity >= 0.4) return 'bg-primary/60';
    if (intensity >= 0.2) return 'bg-primary/40';
    return 'bg-primary/20';
  };

  const filteredData = selectedSector === 'all' 
    ? data 
    : data?.map(state => ({
        ...state,
        investment: state?.sectors?.[selectedSector] || 0,
        startups: Math.floor((state?.sectors?.[selectedSector] || 0) / 2000000)
      }));

  const maxInvestment = Math.max(...filteredData?.map(item => item?.investment));

  const formatCurrency = (value) => {
    return `R$ ${(value / 1000000)?.toFixed(1)}M`;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-card">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Mapa de Investimentos por Estado</h3>
          <p className="text-sm text-muted-foreground">Distribuição geográfica e setorial</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={selectedSector}
            onChange={(e) => setSelectedSector(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {sectors?.map(sector => (
              <option key={sector?.value} value={sector?.value}>
                {sector?.label}
              </option>
            ))}
          </select>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Info" size={16} />
            <span>Hover para detalhes</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 mb-6">
        {filteredData?.map((state, index) => (
          <div
            key={index}
            className={`relative p-4 rounded-lg border border-border cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-modal ${getIntensityColor(state?.investment, maxInvestment)}`}
            onMouseEnter={() => setHoveredState(state)}
            onMouseLeave={() => setHoveredState(null)}
          >
            <div className="text-center">
              <div className="text-xs font-medium text-white mb-1">{state?.state}</div>
              <div className="text-xs text-white/80">{state?.startups} startups</div>
            </div>
          </div>
        ))}
      </div>
      {/* Legend */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">Intensidade:</span>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-primary/20 rounded" />
            <span className="text-xs text-muted-foreground">Baixa</span>
            <div className="w-4 h-4 bg-primary/60 rounded" />
            <span className="text-xs text-muted-foreground">Média</span>
            <div className="w-4 h-4 bg-primary rounded" />
            <span className="text-xs text-muted-foreground">Alta</span>
          </div>
        </div>

        {hoveredState && (
          <div className="bg-background border border-border rounded-lg p-3 shadow-modal">
            <div className="text-sm font-medium text-foreground mb-2">{hoveredState?.state}</div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Investimento:</span>
                <span className="font-medium text-foreground">{formatCurrency(hoveredState?.investment)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Startups:</span>
                <span className="font-medium text-foreground">{hoveredState?.startups}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Crescimento:</span>
                <span className={`font-medium ${hoveredState?.growth >= 0 ? 'text-success' : 'text-error'}`}>
                  {hoveredState?.growth > 0 ? '+' : ''}{hoveredState?.growth}%
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InvestmentHeatmap;