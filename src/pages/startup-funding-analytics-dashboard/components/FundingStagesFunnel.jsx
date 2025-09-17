import React, { useState } from 'react';
import { FunnelChart, Funnel, Cell, ResponsiveContainer, Tooltip, LabelList } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FundingStagesFunnel = ({ data, onStageClick }) => {
  const [selectedStage, setSelectedStage] = useState(null);

  const funnelData = [
    { name: 'Ideação', value: 1000, color: '#E0E7FF', stage: 'ideation' },
    { name: 'Angel', value: 450, color: '#C7D2FE', stage: 'angel' },
    { name: 'Seed', value: 280, color: '#A5B4FC', stage: 'seed' },
    { name: 'Series A', value: 120, color: '#818CF8', stage: 'series-a' },
    { name: 'Series B', value: 65, color: '#6366F1', stage: 'series-b' },
    { name: 'Series C+', value: 25, color: '#4F46E5', stage: 'series-c' },
    { name: 'IPO/Exit', value: 8, color: '#3730A3', stage: 'exit' }
  ];

  const conversionRates = [
    { from: 'Ideação', to: 'Angel', rate: 45 },
    { from: 'Angel', to: 'Seed', rate: 62 },
    { from: 'Seed', to: 'Series A', rate: 43 },
    { from: 'Series A', to: 'Series B', rate: 54 },
    { from: 'Series B', to: 'Series C+', rate: 38 },
    { from: 'Series C+', to: 'IPO/Exit', rate: 32 }
  ];

  const handleStageClick = (stage) => {
    setSelectedStage(stage);
    if (onStageClick) {
      onStageClick(stage);
    }
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      const conversionRate = conversionRates?.find(rate => rate?.to === data?.name);
      
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-modal">
          <p className="font-semibold text-foreground">{data?.name}</p>
          <p className="text-sm text-muted-foreground">
            {data?.value?.toLocaleString('pt-BR')} startups
          </p>
          {conversionRate && (
            <p className="text-sm text-accent">
              Taxa de conversão: {conversionRate?.rate}%
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const renderCustomLabel = (entry) => {
    return `${entry?.name}\n${entry?.value?.toLocaleString('pt-BR')}`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Icon name="Filter" size={24} className="text-primary mr-3" />
          <div>
            <h3 className="text-lg font-semibold text-foreground">Funil de Estágios de Funding</h3>
            <p className="text-sm text-muted-foreground">Progressão de startups através dos estágios de investimento</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            onClick={() => console.log('Export funnel data')}
          >
            Exportar
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="BarChart3"
            onClick={() => console.log('Switch to bar chart view')}
          >
            Visualização
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Funnel Chart */}
        <div className="lg:col-span-2">
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <Tooltip content={<CustomTooltip />} />
                <Funnel
                  dataKey="value"
                  data={funnelData}
                  isAnimationActive={true}
                  onClick={(data) => handleStageClick(data?.stage)}
                  className="cursor-pointer"
                >
                  <LabelList 
                    position="center" 
                    fill="#fff" 
                    stroke="none" 
                    fontSize={12}
                    content={renderCustomLabel}
                  />
                  {funnelData?.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry?.color}
                      stroke={selectedStage === entry?.stage ? '#1E3A8A' : 'none'}
                      strokeWidth={selectedStage === entry?.stage ? 3 : 0}
                    />
                  ))}
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Conversion Rates & Insights */}
        <div className="space-y-4">
          <div>
            <h4 className="text-md font-semibold text-foreground mb-3">Taxas de Conversão</h4>
            <div className="space-y-3">
              {conversionRates?.map((rate, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center">
                    <Icon name="ArrowRight" size={16} className="text-muted-foreground mr-2" />
                    <span className="text-sm text-foreground">{rate?.from} → {rate?.to}</span>
                  </div>
                  <div className="flex items-center">
                    <span className={`text-sm font-semibold ${
                      rate?.rate >= 50 ? 'text-success' : 
                      rate?.rate >= 40 ? 'text-warning' : 'text-error'
                    }`}>
                      {rate?.rate}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <h4 className="text-md font-semibold text-foreground mb-3">Insights Principais</h4>
            <div className="space-y-3">
              <div className="p-3 bg-accent/10 rounded-lg">
                <div className="flex items-center mb-2">
                  <Icon name="TrendingUp" size={16} className="text-accent mr-2" />
                  <span className="text-sm font-medium text-foreground">Melhor Conversão</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Angel → Seed com 62% de taxa de sucesso
                </p>
              </div>
              
              <div className="p-3 bg-warning/10 rounded-lg">
                <div className="flex items-center mb-2">
                  <Icon name="AlertTriangle" size={16} className="text-warning mr-2" />
                  <span className="text-sm font-medium text-foreground">Gargalo Crítico</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Series B → Series C+ precisa de atenção (38%)
                </p>
              </div>

              <div className="p-3 bg-primary/10 rounded-lg">
                <div className="flex items-center mb-2">
                  <Icon name="Target" size={16} className="text-primary mr-2" />
                  <span className="text-sm font-medium text-foreground">Meta de Mercado</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  8 IPOs/Exits esperados este trimestre
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Stage Details Modal Trigger */}
      {selectedStage && (
        <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Icon name="Info" size={20} className="text-primary mr-2" />
              <span className="text-sm font-medium text-foreground">
                Estágio selecionado: {funnelData?.find(d => d?.stage === selectedStage)?.name}
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => console.log('View detailed cohort analysis')}
            >
              Ver Análise Detalhada
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FundingStagesFunnel;