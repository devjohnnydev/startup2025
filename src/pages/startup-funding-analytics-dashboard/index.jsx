import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Navigation from '../../components/ui/Navigation';
import FundingStageFilter from './components/FundingStageFilter';
import MetricsStrip from './components/MetricsStrip';
import FundingStagesFunnel from './components/FundingStagesFunnel';
import TopSectorsTable from './components/TopSectorsTable';
import FundingTimeline from './components/FundingTimeline';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { exportDashboardToPDF, exportDashboardToCSV, exportToExcel, captureChartAsImage } from '../../utils/exportUtils';

const StartupFundingAnalyticsDashboard = () => {
  const [selectedStages, setSelectedStages] = useState(['angel', 'seed', 'series-a']);
  const [selectedSector, setSelectedSector] = useState('all');
  const [dateRange, setDateRange] = useState('12m');
  const [comparisonMode, setComparisonMode] = useState('yoy');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Mock metrics data
  const metricsData = {
    fundingVelocity: 127,
    fundingVelocityChange: 15.3,
    averageRoundSize: 18500000,
    averageRoundSizeChange: 8.7,
    timeToFunding: 89,
    timeToFundingChange: -12.4,
    averageValuation: 95000000,
    valuationTrendChange: 22.1
  };

  // Mock funnel data
  const funnelData = [
    { stage: 'ideation', count: 1000, conversionRate: 45 },
    { stage: 'angel', count: 450, conversionRate: 62 },
    { stage: 'seed', count: 280, conversionRate: 43 },
    { stage: 'series-a', count: 120, conversionRate: 54 },
    { stage: 'series-b', count: 65, conversionRate: 38 },
    { stage: 'series-c', count: 25, conversionRate: 32 },
    { stage: 'exit', count: 8, conversionRate: 0 }
  ];

  // Mock sectors data
  const sectorsData = [
    { sector: 'FinTech', volume: 2850000000, growth: 34.5, deals: 156 },
    { sector: 'HealthTech', volume: 1920000000, growth: 42.1, deals: 89 },
    { sector: 'E-commerce', volume: 1650000000, growth: 18.7, deals: 134 },
    { sector: 'EdTech', volume: 980000000, growth: 56.3, deals: 67 },
    { sector: 'SaaS', volume: 875000000, growth: 29.4, deals: 78 }
  ];

  // Mock timeline data
  const timelineData = [
    { date: '2024-01-15', amount: 25000000, startup: 'FinTech Brasil', outcome: 'success' },
    { date: '2024-02-03', amount: 8500000, startup: 'HealthTech Solutions', outcome: 'success' },
    { date: '2024-03-22', amount: 45000000, startup: 'E-commerce Plus', outcome: 'pending' },
    { date: '2024-04-10', amount: 12000000, startup: 'EdTech Innovation', outcome: 'success' },
    { date: '2024-05-28', amount: 32000000, startup: 'SaaS Company', outcome: 'failed' }
  ];

  useEffect(() => {
    // Simulate data refresh every 6 hours
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 6 * 60 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const handleStageClick = (stage) => {
    console.log('Viewing detailed cohort analysis for stage:', stage);
    // Navigate to detailed analysis or open modal
  };

  const handleDataRefresh = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 2000);
  };

  const handleExportData = async (format) => {
    setIsExporting(true);
    
    try {
      switch (format) {
        case 'pdf':
          await handleExportPDF();
          break;
        case 'csv':
          await handleExportCSV();
          break;
        case 'excel':
          await handleExportExcel();
          break;
        default:
          console.warn('Formato de exportação não suportado:', format);
      }
    } catch (error) {
      console.error('Erro na exportação:', error);
      // You could add a toast notification here
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPDF = async () => {
    const chartImages = [];
    
    // Capture charts as images for PDF
    try {
      const funnelImage = await captureChartAsImage('#funding-stages-funnel');
      if (funnelImage) {
        chartImages?.push({
          title: 'Funil de Estágios de Financiamento',
          image: funnelImage
        });
      }

      const timelineImage = await captureChartAsImage('#funding-timeline');
      if (timelineImage) {
        chartImages?.push({
          title: 'Timeline de Financiamento',
          image: timelineImage
        });
      }
    } catch (error) {
      console.warn('Erro ao capturar gráficos:', error);
    }

    const exportData = {
      metrics: [
        {
          title: 'Velocidade de Funding',
          value: `${metricsData?.fundingVelocity} rodadas/mês`,
          change: `${metricsData?.fundingVelocityChange > 0 ? '+' : ''}${metricsData?.fundingVelocityChange}%`,
          description: 'Número médio de rodadas de financiamento por mês'
        },
        {
          title: 'Tamanho Médio de Rodada',
          value: `R$ ${(metricsData?.averageRoundSize / 1000000)?.toFixed(1)}M`,
          change: `${metricsData?.averageRoundSizeChange > 0 ? '+' : ''}${metricsData?.averageRoundSizeChange}%`,
          description: 'Valor médio das rodadas de investimento'
        },
        {
          title: 'Tempo para Funding',
          value: `${metricsData?.timeToFunding} dias`,
          change: `${metricsData?.timeToFundingChange > 0 ? '+' : ''}${metricsData?.timeToFundingChange}%`,
          description: 'Tempo médio desde a fundação até o primeiro investimento'
        },
        {
          title: 'Valuation Médio',
          value: `R$ ${(metricsData?.averageValuation / 1000000)?.toFixed(0)}M`,
          change: `${metricsData?.valuationTrendChange > 0 ? '+' : ''}${metricsData?.valuationTrendChange}%`,
          description: 'Valuation médio das startups financiadas'
        }
      ],
      charts: chartImages,
      tables: [
        {
          title: 'Principais Setores por Volume de Investimento',
          data: {
            headers: ['Setor', 'Volume (R$)', 'Crescimento (%)', 'Nº de Deals'],
            rows: sectorsData?.map(sector => [
              sector?.sector,
              sector?.volume,
              sector?.growth,
              sector?.deals
            ])
          }
        },
        {
          title: 'Dados do Funil de Financiamento',
          data: {
            headers: ['Estágio', 'Quantidade', 'Taxa de Conversão (%)'],
            rows: funnelData?.map(stage => [
              stage?.stage?.charAt(0)?.toUpperCase() + stage?.stage?.slice(1),
              stage?.count,
              stage?.conversionRate
            ])
          }
        }
      ],
      analysis: [
        'Análise do período de 12 meses mostra crescimento consistente no ecossistema de startups brasileiro',
        'FinTech continua liderando em volume de investimentos com R$ 2.85B',
        'Taxa de conversão entre estágios mantém-se estável, indicando maturidade do mercado',
        'Tempo médio para funding reduziu em 12.4%, demonstrando maior eficiência do ecossistema'
      ]
    };

    await exportDashboardToPDF('startup-funding', exportData, {
      period: `Período: ${dateRange === '12m' ? 'Últimos 12 meses' : dateRange}`,
      metadata: {
        selectedStages: selectedStages?.join(', '),
        selectedSector: selectedSector === 'all' ? 'Todos os setores' : selectedSector
      }
    });
  };

  const handleExportCSV = async () => {
    // Prepare comprehensive data for CSV export
    const csvData = [
      // Metrics data
      ...Object.entries({
        'Velocidade de Funding': metricsData?.fundingVelocity,
        'Variação Velocidade (%)': metricsData?.fundingVelocityChange,
        'Tamanho Médio Rodada (R$)': metricsData?.averageRoundSize,
        'Variação Tamanho (%)': metricsData?.averageRoundSizeChange,
        'Tempo para Funding (dias)': metricsData?.timeToFunding,
        'Variação Tempo (%)': metricsData?.timeToFundingChange,
        'Valuation Médio (R$)': metricsData?.averageValuation,
        'Variação Valuation (%)': metricsData?.valuationTrendChange
      })?.map(([metric, value]) => ({
        Tipo: 'Métrica Principal',
        Categoria: metric,
        Valor: value,
        Período: dateRange,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      })),
      
      // Sectors data
      ...sectorsData?.map(sector => ({
        Tipo: 'Setor',
        Categoria: sector?.sector,
        'Volume (R$)': sector?.volume,
        'Crescimento (%)': sector?.growth,
        'Número de Deals': sector?.deals,
        Período: dateRange,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      })),
      
      // Funnel data
      ...funnelData?.map(stage => ({
        Tipo: 'Estágio Financiamento',
        Categoria: stage?.stage,
        Quantidade: stage?.count,
        'Taxa Conversão (%)': stage?.conversionRate,
        Período: dateRange,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      })),
      
      // Timeline data
      ...timelineData?.map(item => ({
        Tipo: 'Timeline',
        Categoria: item?.startup,
        'Valor (R$)': item?.amount,
        Data: item?.date,
        Status: item?.outcome,
        Período: dateRange,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      }))
    ];

    exportDashboardToCSV('startup-funding', { tableData: csvData }, 'analise_funding_startups');
  };

  const handleExportExcel = async () => {
    // Create Excel-style data structure
    const excelData = [
      // Summary metrics
      {
        'Planilha': 'Métricas Principais',
        'Métrica': 'Velocidade de Funding',
        'Valor': metricsData?.fundingVelocity,
        'Unidade': 'rodadas/mês',
        'Variação (%)': metricsData?.fundingVelocityChange
      },
      {
        'Planilha': 'Métricas Principais',
        'Métrica': 'Tamanho Médio de Rodada',
        'Valor': metricsData?.averageRoundSize,
        'Unidade': 'R$',
        'Variação (%)': metricsData?.averageRoundSizeChange
      },
      {
        'Planilha': 'Métricas Principais',
        'Métrica': 'Tempo para Funding',
        'Valor': metricsData?.timeToFunding,
        'Unidade': 'dias',
        'Variação (%)': metricsData?.timeToFundingChange
      },
      {
        'Planilha': 'Métricas Principais',
        'Métrica': 'Valuation Médio',
        'Valor': metricsData?.averageValuation,
        'Unidade': 'R$',
        'Variação (%)': metricsData?.valuationTrendChange
      },
      
      // Add sectors data with different sheet indicator
      ...sectorsData?.map(sector => ({
        'Planilha': 'Análise por Setores',
        'Setor': sector?.sector,
        'Volume Investimento (R$)': sector?.volume,
        'Taxa Crescimento (%)': sector?.growth,
        'Número de Deals': sector?.deals,
        'Participação Mercado (%)': ((sector?.volume / sectorsData?.reduce((sum, s) => sum + s?.volume, 0)) * 100)?.toFixed(2)
      })),
      
      // Add funnel analysis
      ...funnelData?.map(stage => ({
        'Planilha': 'Funil de Financiamento',
        'Estágio': stage?.stage,
        'Quantidade Startups': stage?.count,
        'Taxa Conversão (%)': stage?.conversionRate,
        'Taxa Retenção (%)': stage?.conversionRate ? (100 - stage?.conversionRate)?.toFixed(1) : 'N/A'
      }))
    ];

    exportToExcel(excelData, 'relatorio_completo_funding_startups');
  };

  const formatLastUpdated = () => {
    return lastUpdated?.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/Sao_Paulo'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Navigation />
      
      <main className="pt-32 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Análise de Funding de Startups
                </h1>
                <p className="text-lg text-muted-foreground">
                  Explore padrões de financiamento, progressão de estágios e oportunidades de investimento
                  <span className="text-xs block mt-1 text-muted-foreground/70">
                    Explore funding patterns, stage progression and investment opportunities
                  </span>
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Última atualização</p>
                  <p className="text-sm font-medium text-foreground">{formatLastUpdated()}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDataRefresh}
                  disabled={isLoading}
                  iconName={isLoading ? "Loader2" : "RefreshCw"}
                  className={isLoading ? 'animate-spin' : ''}
                >
                  {isLoading ? 'Atualizando...' : 'Atualizar'}
                </Button>
              </div>
            </div>
          </div>

          {/* Filters */}
          <FundingStageFilter
            selectedStages={selectedStages}
            onStageChange={setSelectedStages}
            selectedSector={selectedSector}
            onSectorChange={setSelectedSector}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            comparisonMode={comparisonMode}
            onComparisonModeChange={setComparisonMode}
          />

          {/* Key Metrics */}
          <MetricsStrip metrics={metricsData} />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-8">
            {/* Funding Stages Funnel - 8 columns */}
            <div className="xl:col-span-8">
              <FundingStagesFunnel 
                data={funnelData} 
                onStageClick={handleStageClick}
              />
            </div>

            {/* Top Sectors Table - 4 columns */}
            <div className="xl:col-span-4">
              <TopSectorsTable data={sectorsData} />
            </div>
          </div>

          {/* Full-width Timeline */}
          <div className="mb-8">
            <FundingTimeline data={timelineData} />
          </div>

          {/* Export & Actions */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Icon name="Download" size={24} className="text-primary mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Exportar Dados</h3>
                  <p className="text-sm text-muted-foreground">
                    Baixe relatórios detalhados e dados para análise externa
                    <span className="text-xs block mt-1 text-muted-foreground/70">
                      Download detailed reports and data for external analysis
                    </span>
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => handleExportData('pdf')}
                  iconName={isExporting ? "Loader2" : "FileText"}
                  disabled={isExporting}
                  className={isExporting ? 'animate-spin' : ''}
                >
                  {isExporting ? 'Gerando...' : 'Relatório PDF'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleExportData('csv')}
                  iconName={isExporting ? "Loader2" : "Table"}
                  disabled={isExporting}
                  className={isExporting ? 'animate-spin' : ''}
                >
                  {isExporting ? 'Gerando...' : 'Dados CSV'}
                </Button>
                <Button
                  variant="default"
                  onClick={() => handleExportData('excel')}
                  iconName={isExporting ? "Loader2" : "Sheet"}
                  disabled={isExporting}
                  className={isExporting ? 'animate-spin' : ''}
                >
                  {isExporting ? 'Gerando...' : 'Planilha Excel'}
                </Button>
              </div>
            </div>
            
            {/* Export Progress Indicator */}
            {isExporting && (
              <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                <div className="flex items-center space-x-2">
                  <Icon name="Loader2" size={16} className="text-primary animate-spin" />
                  <span className="text-sm text-primary font-medium">
                    Processando exportação... Isso pode levar alguns segundos.
                  </span>
                </div>
              </div>
            )}

            {/* Export Help Text */}
            <div className="mt-4 text-xs text-muted-foreground border-t border-border pt-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <span className="font-medium text-foreground">PDF:</span> Relatório visual completo com gráficos e análises
                </div>
                <div>
                  <span className="font-medium text-foreground">CSV:</span> Dados tabulares para análise em outras ferramentas
                </div>
                <div>
                  <span className="font-medium text-foreground">Excel:</span> Planilha formatada com múltiplas abas de dados
                </div>
              </div>
            </div>
          </div>

          {/* Data Sources & Methodology */}
          <div className="mt-8 bg-muted/20 border border-border rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-2 flex items-center">
                  <Icon name="Database" size={18} className="mr-2" />
                  Fontes de Dados
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Crunchbase API</li>
                  <li>• PitchBook Database</li>
                  <li>• CB Insights</li>
                  <li>• ANBIMA Reports</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2 flex items-center">
                  <Icon name="Clock" size={18} className="mr-2" />
                  Frequência de Atualização
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Investimentos ativos: Diário</li>
                  <li>• Tendências de mercado: Semanal</li>
                  <li>• Impactos de política: Mensal</li>
                  <li>• Dados históricos: Contínuo</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2 flex items-center">
                  <Icon name="Shield" size={18} className="mr-2" />
                  Conformidade
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• LGPD Compliance</li>
                  <li>• Dados criptografados</li>
                  <li>• Backup automático</li>
                  <li>• Auditoria contínua</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StartupFundingAnalyticsDashboard;