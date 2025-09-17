import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const StateInvestmentMap = ({ data }) => {
  const [selectedSector, setSelectedSector] = useState('all');
  const [viewMode, setViewMode] = useState('investment'); // investment, startups, growth
  const [hoveredState, setHoveredState] = useState(null);

  // Brazilian states data with English translations for key terms
  const stateInfo = {
    'SP': { 
      name: 'São Paulo', 
      region: 'Sudeste | Southeast',
      capital: 'São Paulo',
      englishNote: 'Brazil\'s Economic Hub | Principal Centro Econômico' 
    },
    'RJ': { 
      name: 'Rio de Janeiro', 
      region: 'Sudeste | Southeast',
      capital: 'Rio de Janeiro',
      englishNote: 'Innovation Center | Centro de Inovação' 
    },
    'MG': { 
      name: 'Minas Gerais', 
      region: 'Sudeste | Southeast',
      capital: 'Belo Horizonte',
      englishNote: 'Mining & Tech Hub | Centro de Mineração e Tecnologia' 
    },
    'RS': { 
      name: 'Rio Grande do Sul', 
      region: 'Sul | South',
      capital: 'Porto Alegre',
      englishNote: 'Southern Tech Hub | Centro Tecnológico do Sul' 
    },
    'PR': { 
      name: 'Paraná', 
      region: 'Sul | South',
      capital: 'Curitiba',
      englishNote: 'Smart Cities Leader | Líder em Cidades Inteligentes' 
    },
    'SC': { 
      name: 'Santa Catarina', 
      region: 'Sul | South',
      capital: 'Florianópolis',
      englishNote: 'Magic Island Tech | Ilha da Magia Tecnológica' 
    },
    'BA': { 
      name: 'Bahia', 
      region: 'Nordeste | Northeast',
      capital: 'Salvador',
      englishNote: 'Cultural Tech Hub | Centro Tecnológico Cultural' 
    },
    'GO': { 
      name: 'Goiás', 
      region: 'Centro-Oeste | Midwest',
      capital: 'Goiânia',
      englishNote: 'Agritech Center | Centro de Agrotecnologia' 
    },
    'PE': { 
      name: 'Pernambuco', 
      region: 'Nordeste | Northeast',
      capital: 'Recife',
      englishNote: 'Digital Port | Porto Digital' 
    },
    'CE': { 
      name: 'Ceará', 
      region: 'Nordeste | Northeast',
      capital: 'Fortaleza',
      englishNote: 'Software Hub | Centro de Software' 
    },
    'DF': { 
      name: 'Distrito Federal', 
      region: 'Centro-Oeste | Midwest',
      capital: 'Brasília',
      englishNote: 'GovTech Capital | Capital do GovTech' 
    },
    'ES': { 
      name: 'Espírito Santo', 
      region: 'Sudeste | Southeast',
      capital: 'Vitória',
      englishNote: 'Port & Logistics Tech | Tecnologia Portuária e Logística' 
    }
  };

  const sectors = [
    { value: 'all', label: 'Todos os Setores | All Sectors', color: '#3b82f6' },
    { value: 'fintech', label: 'Fintech | Financial Technology', color: '#10b981' },
    { value: 'healthtech', label: 'Healthtech | Health Technology', color: '#f59e0b' },
    { value: 'edtech', label: 'Edtech | Education Technology', color: '#8b5cf6' },
    { value: 'agtech', label: 'Agtech | Agriculture Technology', color: '#84cc16' },
    { value: 'proptech', label: 'Proptech | Property Technology', color: '#ef4444' }
  ];

  const viewModes = [
    { value: 'investment', label: 'Volume de Investimento | Investment Volume', icon: 'DollarSign' },
    { value: 'startups', label: 'Número de Startups | Number of Startups', icon: 'Building2' },
    { value: 'growth', label: 'Taxa de Crescimento | Growth Rate', icon: 'TrendingUp' }
  ];

  const getIntensityColor = (value, maxValue, minValue) => {
    if (!value || maxValue === minValue) return 'bg-muted/20';
    
    const intensity = (value - minValue) / (maxValue - minValue);
    const selectedSectorData = sectors?.find(s => s?.value === selectedSector);
    const baseColor = selectedSectorData?.color || '#3b82f6';
    
    if (intensity >= 0.8) return `bg-primary`;
    if (intensity >= 0.6) return `bg-primary/80`;
    if (intensity >= 0.4) return `bg-primary/60`;
    if (intensity >= 0.2) return `bg-primary/40`;
    return `bg-primary/20`;
  };

  const getDataForView = (stateData) => {
    if (selectedSector === 'all') {
      switch (viewMode) {
        case 'investment': return stateData?.investment || 0;
        case 'startups': return stateData?.startups || 0;
        case 'growth': return stateData?.growth || 0;
        default: return stateData?.investment || 0;
      }
    } else {
      const sectorValue = stateData?.sectors?.[selectedSector] || 0;
      switch (viewMode) {
        case 'investment': return sectorValue;
        case 'startups': return Math.floor(sectorValue / 2000000); // Estimate startups from investment
        case 'growth': return stateData?.growth || 0; // Growth is overall, not sector-specific
        default: return sectorValue;
      }
    }
  };

  const processedData = data?.map(state => ({
    ...state,
    displayValue: getDataForView(state)
  }));

  const maxValue = Math.max(...processedData?.map(item => item?.displayValue));
  const minValue = Math.min(...processedData?.map(item => item?.displayValue));

  const formatDisplayValue = (value, mode) => {
    switch (mode) {
      case 'investment':
        return value >= 1000000000 
          ? `R$ ${(value / 1000000000)?.toFixed(1)}B` 
          : `R$ ${(value / 1000000)?.toFixed(1)}M`;
      case 'startups':
        return `${value} startups`;
      case 'growth':
        return `${value > 0 ? '+' : ''}${value?.toFixed(1)}%`;
      default:
        return value;
    }
  };

  const getSectorBreakdown = (stateData) => {
    if (!stateData?.sectors) return [];
    
    const sectorData = Object.entries(stateData?.sectors)?.map(([key, value]) => ({
        key,
        value,
        label: sectors?.find(s => s?.value === key)?.label || key,
        color: sectors?.find(s => s?.value === key)?.color || '#gray'
      }))?.sort((a, b) => b?.value - a?.value);
    
    return sectorData;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-card">
      {/* Header with bilingual title */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Mapa de Investimentos por Estado
          </h3>
          <p className="text-sm text-muted-foreground">
            Distribuição geográfica e setorial brasileira
          </p>
          <p className="text-xs text-muted-foreground/70">
            Brazilian Geographic and Sectoral Distribution
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row lg:items-center space-y-3 lg:space-y-0 lg:space-x-4">
          {/* View Mode Selector */}
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {viewModes?.map(mode => (
              <option key={mode?.value} value={mode?.value}>
                {mode?.label}
              </option>
            ))}
          </select>

          {/* Sector Filter */}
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
        </div>
      </div>
      {/* States Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
        {processedData?.map((state, index) => {
          const stateDetail = stateInfo?.[state?.state];
          return (
            <div
              key={index}
              className={`relative p-3 rounded-lg border border-border cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-primary/50 ${getIntensityColor(state?.displayValue, maxValue, minValue)}`}
              onMouseEnter={() => setHoveredState(state)}
              onMouseLeave={() => setHoveredState(null)}
            >
              <div className="text-center">
                <div className="text-sm font-bold text-white mb-1">
                  {state?.state}
                </div>
                <div className="text-xs text-white/90 mb-1">
                  {stateDetail?.name}
                </div>
                <div className="text-xs text-white/80 font-medium">
                  {formatDisplayValue(state?.displayValue, viewMode)}
                </div>
                <div className="text-xs text-white/70 mt-1">
                  {stateDetail?.region?.split(' | ')?.[1]}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Legend and Hover Details */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
        {/* Legend */}
        <div className="flex flex-col space-y-2">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">
              Intensidade | Intensity:
            </span>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-primary/20 rounded" />
              <span className="text-xs text-muted-foreground">Baixa | Low</span>
              <div className="w-4 h-4 bg-primary/60 rounded" />
              <span className="text-xs text-muted-foreground">Média | Medium</span>
              <div className="w-4 h-4 bg-primary rounded" />
              <span className="text-xs text-muted-foreground">Alta | High</span>
            </div>
          </div>
          
          <div className="text-xs text-muted-foreground/70">
            Passe o mouse sobre os estados para ver detalhes | Hover over states for details
          </div>
        </div>

        {/* Hover Details Panel */}
        {hoveredState && (
          <div className="bg-background border border-border rounded-lg p-4 shadow-modal max-w-sm">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-base font-bold text-foreground">
                  {stateInfo?.[hoveredState?.state]?.name} ({hoveredState?.state})
                </div>
                <div className="text-xs text-muted-foreground">
                  {stateInfo?.[hoveredState?.state]?.region}
                </div>
                <div className="text-xs text-muted-foreground/70 mt-1">
                  {stateInfo?.[hoveredState?.state]?.englishNote}
                </div>
              </div>
              <Icon name="MapPin" size={20} className="text-primary" />
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Total Investment | Investimento Total:</span>
                <span className="font-semibold text-foreground">
                  {formatDisplayValue(hoveredState?.investment, 'investment')}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Startups:</span>
                <span className="font-semibold text-foreground">{hoveredState?.startups}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Growth | Crescimento:</span>
                <span className={`font-semibold ${hoveredState?.growth >= 0 ? 'text-success' : 'text-error'}`}>
                  {hoveredState?.growth > 0 ? '+' : ''}{hoveredState?.growth}%
                </span>
              </div>
            </div>

            {/* Sector Breakdown */}
            {hoveredState?.sectors && (
              <div className="mt-4 pt-3 border-t border-border">
                <div className="text-xs font-medium text-foreground mb-2">
                  Distribuição Setorial | Sector Distribution:
                </div>
                <div className="space-y-1">
                  {getSectorBreakdown(hoveredState)?.slice(0, 3)?.map((sector, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <span className="text-muted-foreground">
                        {sector?.label?.split(' | ')?.[0]}:
                      </span>
                      <span className="font-medium text-foreground">
                        {formatDisplayValue(sector?.value, 'investment')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StateInvestmentMap;