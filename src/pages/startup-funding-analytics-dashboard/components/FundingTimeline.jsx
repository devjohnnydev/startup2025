import React, { useState, useRef, useEffect } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Brush } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FundingTimeline = ({ data }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('12m');
  const [selectedOutcome, setSelectedOutcome] = useState('all');
  const [zoomDomain, setZoomDomain] = useState(null);
  const chartRef = useRef(null);

  const timelineData = [
    {
      date: new Date('2024-01-15')?.getTime(),
      amount: 25000000,
      startup: 'FinTech Brasil',
      stage: 'Series A',
      outcome: 'success',
      sector: 'FinTech',
      investors: ['Sequoia Capital', 'Kaszek Ventures'],
      valuation: 150000000
    },
    {
      date: new Date('2024-02-03')?.getTime(),
      amount: 8500000,
      startup: 'HealthTech Solutions',
      stage: 'Seed',
      outcome: 'success',
      sector: 'HealthTech',
      investors: ['Monashees', 'Valor Capital'],
      valuation: 45000000
    },
    {
      date: new Date('2024-02-18')?.getTime(),
      amount: 45000000,
      startup: 'E-commerce Plus',
      stage: 'Series B',
      outcome: 'success',
      sector: 'E-commerce',
      investors: ['SoftBank', 'Tiger Global'],
      valuation: 280000000
    },
    {
      date: new Date('2024-03-05')?.getTime(),
      amount: 12000000,
      startup: 'EdTech Innovation',
      stage: 'Series A',
      outcome: 'pending',
      sector: 'EdTech',
      investors: ['Redpoint Ventures', 'Canary'],
      valuation: 75000000
    },
    {
      date: new Date('2024-03-22')?.getTime(),
      amount: 3200000,
      startup: 'AgTech Startup',
      stage: 'Seed',
      outcome: 'success',
      sector: 'AgTech',
      investors: ['SP Ventures', 'Barn Investimentos'],
      valuation: 18000000
    },
    {
      date: new Date('2024-04-10')?.getTime(),
      amount: 18000000,
      startup: 'SaaS Company',
      stage: 'Series A',
      outcome: 'success',
      sector: 'SaaS',
      investors: ['Accel Partners', 'Endeavor Catalyst'],
      valuation: 95000000
    },
    {
      date: new Date('2024-04-28')?.getTime(),
      amount: 6800000,
      startup: 'PropTech Ventures',
      stage: 'Seed',
      outcome: 'failed',
      sector: 'PropTech',
      investors: ['Vox Capital', 'Astella Investimentos'],
      valuation: 35000000
    },
    {
      date: new Date('2024-05-15')?.getTime(),
      amount: 32000000,
      startup: 'Mobility Tech',
      stage: 'Series B',
      outcome: 'success',
      sector: 'Mobility',
      investors: ['Uber Ventures', 'Didi Ventures'],
      valuation: 200000000
    },
    {
      date: new Date('2024-06-02')?.getTime(),
      amount: 15500000,
      startup: 'CleanTech Solutions',
      stage: 'Series A',
      outcome: 'pending',
      sector: 'CleanTech',
      investors: ['Energy Impact Partners', 'Breakthrough Energy'],
      valuation: 85000000
    },
    {
      date: new Date('2024-06-20')?.getTime(),
      amount: 55000000,
      startup: 'FinTech Advanced',
      stage: 'Series C',
      outcome: 'success',
      sector: 'FinTech',
      investors: ['Goldman Sachs', 'JPMorgan Chase'],
      valuation: 450000000
    }
  ];

  const getOutcomeColor = (outcome) => {
    switch (outcome) {
      case 'success': return '#10B981';
      case 'failed': return '#DC2626';
      case 'pending': return '#D97706';
      default: return '#6B7280';
    }
  };

  const getStageSize = (stage) => {
    switch (stage) {
      case 'Angel': return 60;
      case 'Seed': return 80;
      case 'Series A': return 100;
      case 'Series B': return 120;
      case 'Series C': return 140;
      default: return 80;
    }
  };

  const formatCurrency = (value) => {
    if (value >= 1000000) {
      return `R$ ${(value / 1000000)?.toFixed(1)}M`;
    }
    return `R$ ${value?.toLocaleString('pt-BR')}`;
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp)?.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const filteredData = timelineData?.filter(item => {
    if (selectedOutcome !== 'all' && item?.outcome !== selectedOutcome) {
      return false;
    }
    return true;
  });

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      
      return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-modal max-w-sm">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-foreground">{data?.startup}</h4>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              data?.outcome === 'success' ? 'bg-success/10 text-success' :
              data?.outcome === 'failed'? 'bg-error/10 text-error' : 'bg-warning/10 text-warning'
            }`}>
              {data?.outcome === 'success' ? 'Sucesso' : 
               data?.outcome === 'failed' ? 'Falhou' : 'Pendente'}
            </span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Valor:</span>
              <span className="font-medium text-foreground">{formatCurrency(data?.amount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estágio:</span>
              <span className="font-medium text-foreground">{data?.stage}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Setor:</span>
              <span className="font-medium text-foreground">{data?.sector}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Data:</span>
              <span className="font-medium text-foreground">{formatDate(data?.date)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Valuation:</span>
              <span className="font-medium text-foreground">{formatCurrency(data?.valuation)}</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground mb-1">Investidores:</p>
            <div className="flex flex-wrap gap-1">
              {data?.investors?.map((investor, index) => (
                <span key={index} className="px-2 py-1 bg-muted/30 rounded text-xs text-foreground">
                  {investor}
                </span>
              ))}
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const handleBrushChange = (brushData) => {
    if (brushData && brushData?.startIndex !== undefined && brushData?.endIndex !== undefined) {
      const startDate = filteredData?.[brushData?.startIndex]?.date;
      const endDate = filteredData?.[brushData?.endIndex]?.date;
      setZoomDomain([startDate, endDate]);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Icon name="Timeline" size={24} className="text-primary mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-foreground">Timeline de Funding</h3>
              <p className="text-sm text-muted-foreground">Cronologia de rodadas de investimento com resultados</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="ZoomIn"
              onClick={() => console.log('Enable zoom mode')}
            >
              Zoom
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              onClick={() => console.log('Export timeline data')}
            >
              Exportar
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Período:</span>
            <div className="flex space-x-1">
              {['3m', '6m', '12m', '2y']?.map(period => (
                <Button
                  key={period}
                  variant={selectedPeriod === period ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedPeriod(period)}
                  className="text-xs"
                >
                  {period}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Resultado:</span>
            <div className="flex space-x-1">
              {[
                { value: 'all', label: 'Todos' },
                { value: 'success', label: 'Sucesso' },
                { value: 'pending', label: 'Pendente' },
                { value: 'failed', label: 'Falhou' }
              ]?.map(outcome => (
                <Button
                  key={outcome?.value}
                  variant={selectedOutcome === outcome?.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedOutcome(outcome?.value)}
                  className="text-xs"
                >
                  {outcome?.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Timeline Chart */}
      <div className="p-6">
        <div className="h-96 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart
              data={filteredData}
              margin={{ top: 20, right: 20, bottom: 60, left: 20 }}
              ref={chartRef}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                type="number"
                dataKey="date"
                scale="time"
                domain={zoomDomain || ['dataMin', 'dataMax']}
                tickFormatter={formatDate}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis 
                type="number"
                dataKey="amount"
                tickFormatter={formatCurrency}
                scale="log"
                domain={['dataMin', 'dataMax']}
              />
              <Tooltip content={<CustomTooltip />} />
              <Scatter
                dataKey="amount"
                fill={(entry) => getOutcomeColor(entry?.outcome)}
              >
                {filteredData?.map((entry, index) => (
                  <circle
                    key={index}
                    r={getStageSize(entry?.stage) / 10}
                    fill={getOutcomeColor(entry?.outcome)}
                    fillOpacity={0.7}
                    stroke={getOutcomeColor(entry?.outcome)}
                    strokeWidth={2}
                    className="cursor-pointer hover:opacity-100 transition-opacity"
                  />
                ))}
              </Scatter>
              <Brush
                dataKey="date"
                height={30}
                stroke="#3B82F6"
                onChange={handleBrushChange}
                tickFormatter={formatDate}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-success"></div>
            <span className="text-muted-foreground">Sucesso</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-warning"></div>
            <span className="text-muted-foreground">Pendente</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-error"></div>
            <span className="text-muted-foreground">Falhou</span>
          </div>
          <div className="flex items-center space-x-2 ml-6">
            <span className="text-muted-foreground">Tamanho da bolha = Estágio de funding</span>
          </div>
        </div>
      </div>
      {/* Summary Stats */}
      <div className="p-6 border-t border-border bg-muted/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-foreground">{filteredData?.length}</p>
            <p className="text-sm text-muted-foreground">Total de Rodadas</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-success">
              {filteredData?.filter(d => d?.outcome === 'success')?.length}
            </p>
            <p className="text-sm text-muted-foreground">Sucessos</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-warning">
              {filteredData?.filter(d => d?.outcome === 'pending')?.length}
            </p>
            <p className="text-sm text-muted-foreground">Pendentes</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              {formatCurrency(filteredData?.reduce((sum, d) => sum + d?.amount, 0))}
            </p>
            <p className="text-sm text-muted-foreground">Volume Total</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FundingTimeline;