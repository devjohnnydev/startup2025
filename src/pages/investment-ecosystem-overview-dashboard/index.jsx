import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Navigation from '../../components/ui/Navigation';
import KPICard from './components/KPICard';
import InvestmentFlowChart from './components/InvestmentFlowChart';
import RegionalComparison from './components/RegionalComparison';

import StateInvestmentMap from './components/StateInvestmentMap';
import EcosystemHealthScore from './components/EcosystemHealthScore';
import Icon from '../../components/AppIcon';
import { exportDashboardToPDF, exportDashboardToCSV, exportToExcel, captureChartAsImage } from '../../utils/exportUtils';
import Button from '../../components/ui/Button';


const InvestmentEcosystemOverviewDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Mock data for KPI cards
  const kpiData = [
    {
      title: 'Volume Total de Investimentos',
      value: 2847000000,
      change: 12.5,
      changeType: 'positive',
      icon: 'DollarSign',
      currency: 'BRL'
    },
    {
      title: 'Startups Ativas',
      value: 1247,
      change: 8.3,
      changeType: 'positive',
      icon: 'Building2'
    },
    {
      title: 'Rodadas Concluídas',
      value: 342,
      change: -2.1,
      changeType: 'negative',
      icon: 'Target'
    },
    {
      title: 'Score de Saúde',
      value: 78,
      change: 5.2,
      changeType: 'positive',
      icon: 'Activity',
      suffix: '/100'
    }
  ];

  // Mock data for investment flow chart
  const investmentFlowData = [
    { month: 'Jan', investmentVolume: 180000000, successRate: 68 },
    { month: 'Fev', investmentVolume: 220000000, successRate: 72 },
    { month: 'Mar', investmentVolume: 195000000, successRate: 65 },
    { month: 'Abr', investmentVolume: 240000000, successRate: 75 },
    { month: 'Mai', investmentVolume: 280000000, successRate: 78 },
    { month: 'Jun', investmentVolume: 310000000, successRate: 82 },
    { month: 'Jul', investmentVolume: 290000000, successRate: 79 },
    { month: 'Ago', investmentVolume: 320000000, successRate: 85 },
    { month: 'Set', investmentVolume: 350000000, successRate: 88 },
    { month: 'Out', investmentVolume: 380000000, successRate: 91 },
    { month: 'Nov', investmentVolume: 420000000, successRate: 89 },
    { month: 'Dez', investmentVolume: 450000000, successRate: 92 }
  ];

  // Mock data for regional comparison
  const regionalComparisonData = [
    { region: 'Brasil', volume: 2847000000, startups: 1247, growth: 12.5 },
    { region: 'EUA', volume: 8500000000, startups: 4200, growth: 8.2 },
    { region: 'Europa', volume: 3200000000, startups: 1800, growth: 6.8 },
    { region: 'Ásia', volume: 4100000000, startups: 2300, growth: 15.3 },
    { region: 'Canadá', volume: 1200000000, startups: 680, growth: 4.1 }
  ];

  // Enhanced mock data for state investment map with more comprehensive data
  const stateInvestmentData = [
    { 
      state: 'SP', 
      investment: 1200000000, 
      startups: 450, 
      growth: 15.2,
      sectors: {
        fintech: 400000000,
        healthtech: 300000000,
        edtech: 200000000,
        agtech: 150000000,
        proptech: 150000000
      }
    },
    { 
      state: 'RJ', 
      investment: 380000000, 
      startups: 180, 
      growth: 8.7,
      sectors: {
        fintech: 150000000,
        healthtech: 100000000,
        edtech: 80000000,
        agtech: 30000000,
        proptech: 20000000
      }
    },
    { 
      state: 'MG', 
      investment: 220000000, 
      startups: 120, 
      growth: 12.1,
      sectors: {
        fintech: 80000000,
        healthtech: 60000000,
        edtech: 40000000,
        agtech: 25000000,
        proptech: 15000000
      }
    },
    { 
      state: 'RS', 
      investment: 180000000, 
      startups: 95, 
      growth: 6.3,
      sectors: {
        fintech: 70000000,
        healthtech: 45000000,
        edtech: 35000000,
        agtech: 20000000,
        proptech: 10000000
      }
    },
    { 
      state: 'PR', 
      investment: 150000000, 
      startups: 85, 
      growth: 9.8,
      sectors: {
        fintech: 60000000,
        healthtech: 40000000,
        edtech: 25000000,
        agtech: 15000000,
        proptech: 10000000
      }
    },
    { 
      state: 'SC', 
      investment: 140000000, 
      startups: 78, 
      growth: 11.2,
      sectors: {
        fintech: 55000000,
        healthtech: 35000000,
        edtech: 25000000,
        agtech: 15000000,
        proptech: 10000000
      }
    },
    { 
      state: 'BA', 
      investment: 120000000, 
      startups: 65, 
      growth: 7.5,
      sectors: {
        fintech: 45000000,
        healthtech: 30000000,
        edtech: 25000000,
        agtech: 12000000,
        proptech: 8000000
      }
    },
    { 
      state: 'GO', 
      investment: 95000000, 
      startups: 52, 
      growth: 14.3,
      sectors: {
        fintech: 35000000,
        healthtech: 25000000,
        edtech: 20000000,
        agtech: 10000000,
        proptech: 5000000
      }
    },
    { 
      state: 'PE', 
      investment: 85000000, 
      startups: 48, 
      growth: 5.9,
      sectors: {
        fintech: 32000000,
        healthtech: 22000000,
        edtech: 18000000,
        agtech: 8000000,
        proptech: 5000000
      }
    },
    { 
      state: 'CE', 
      investment: 75000000, 
      startups: 42, 
      growth: 8.1,
      sectors: {
        fintech: 28000000,
        healthtech: 20000000,
        edtech: 15000000,
        agtech: 7000000,
        proptech: 5000000
      }
    },
    { 
      state: 'DF', 
      investment: 65000000, 
      startups: 35, 
      growth: 10.4,
      sectors: {
        fintech: 25000000,
        healthtech: 18000000,
        edtech: 12000000,
        agtech: 6000000,
        proptech: 4000000
      }
    },
    { 
      state: 'ES', 
      investment: 55000000, 
      startups: 28, 
      growth: 6.7,
      sectors: {
        fintech: 20000000,
        healthtech: 15000000,
        edtech: 10000000,
        agtech: 6000000,
        proptech: 4000000
      }
    }
  ];

  // Mock data for ecosystem health score
  const ecosystemHealthMetrics = [
    { name: 'Volume de Investimentos', value: 85 },
    { name: 'Diversidade Setorial', value: 72 },
    { name: 'Taxa de Sucesso', value: 78 },
    { name: 'Crescimento Regional', value: 81 },
    { name: 'Inovação Tecnológica', value: 75 }
  ];

  const LoadingSkeleton = () => (
    <div className="animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)]?.map((_, i) => (
          <div key={i} className="bg-muted rounded-lg h-32" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-muted rounded-lg h-96" />
        <div className="bg-muted rounded-lg h-96" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-muted rounded-lg h-80" />
        <div className="bg-muted rounded-lg h-80" />
      </div>
    </div>
  );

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
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPDF = async () => {
    const chartImages = [];
    
    try {
      const flowChartImage = await captureChartAsImage('#investment-flow-chart');
      if (flowChartImage) {
        chartImages.push({
          title: 'Fluxo de Investimentos Mensais',
          image: flowChartImage
        });
      }

      const mapImage = await captureChartAsImage('#state-investment-map');
      if (mapImage) {
        chartImages.push({
          title: 'Mapa de Investimentos por Estado',
          image: mapImage
        });
      }

      const regionalImage = await captureChartAsImage('#regional-comparison');
      if (regionalImage) {
        chartImages.push({
          title: 'Comparação Regional',
          image: regionalImage
        });
      }
    } catch (error) {
      console.warn('Erro ao capturar gráficos:', error);
    }

    const exportData = {
      metrics: kpiData.map(kpi => ({
        title: kpi.title,
        value: kpi.currency === 'BRL' ? 
          `R$ ${(kpi.value / 1000000000).toFixed(2)}B` : 
          kpi.value.toLocaleString('pt-BR') + (kpi.suffix || ''),
        change: `${kpi.change > 0 ? '+' : ''}${kpi.change}%`,
        description: `Indicador chave de performance do ecossistema brasileiro`
      })),
      charts: chartImages,
      tables: [
        {
          title: 'Análise Regional por Estado',
          data: {
            headers: ['Estado', 'Investimento (R$)', 'Startups', 'Crescimento (%)', 'Setor Principal'],
            rows: stateInvestmentData.slice(0, 10).map(state => [
              state.state,
              state.investment,
              state.startups,
              state.growth,
              Object.entries(state.sectors || {})
                .sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A'
            ])
          }
        },
        {
          title: 'Comparação Regional Internacional',
          data: {
            headers: ['Região', 'Volume (R$)', 'Startups', 'Crescimento (%)'],
            rows: regionalComparisonData.map(region => [
              region.region,
              region.volume,
              region.startups,
              region.growth
            ])
          }
        }
      ],
      analysis: [
        'Ecossistema brasileiro apresenta crescimento de 12.5% no volume total de investimentos',
        'São Paulo mantém liderança com R$ 1.2B em investimentos, seguido pelo Rio de Janeiro',
        'Score de saúde do ecossistema em 78/100 indica ambiente favorável para startups',
        'Diversificação setorial equilibrada com destaque para FinTech e HealthTech'
      ]
    };

    await exportDashboardToPDF('investment-ecosystem', exportData, {
      period: 'Dados consolidados do ecossistema brasileiro',
      metadata: {
        healthScore: '78/100',
        topState: 'São Paulo',
        totalVolume: 'R$ 2.85B'
      }
    });
  };

  const handleExportCSV = async () => {
    const csvData = [
      // KPI Data
      ...kpiData.map(kpi => ({
        Tipo: 'KPI Ecossistema',
        Métrica: kpi.title,
        Valor: kpi.value,
        'Variação (%)': kpi.change,
        'Tipo Variação': kpi.changeType,
        'Data Exportação': new Date().toLocaleString('pt-BR')
      })),
      
      // State Investment Data
      ...stateInvestmentData.map(state => ({
        Tipo: 'Análise por Estado',
        Estado: state.state,
        'Investimento (R$)': state.investment,
        'Número Startups': state.startups,
        'Crescimento (%)': state.growth,
        'Setor Principal': Object.entries(state.sectors || {})
          .sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A',
        'Valor Setor Principal': Object.entries(state.sectors || {})
          .sort(([,a], [,b]) => b - a)[0]?.[1] || 0,
        'Data Exportação': new Date().toLocaleString('pt-BR')
      })),
      
      // Regional Comparison
      ...regionalComparisonData.map(region => ({
        Tipo: 'Comparação Regional',
        Região: region.region,
        'Volume (R$)': region.volume,
        'Startups': region.startups,
        'Crescimento (%)': region.growth,
        'Posição Ranking': regionalComparisonData.findIndex(r => r.region === region.region) + 1,
        'Data Exportação': new Date().toLocaleString('pt-BR')
      })),
      
      // Investment Flow Data
      ...investmentFlowData.map(flow => ({
        Tipo: 'Fluxo Investimentos',
        Mês: flow.month,
        'Volume Investimento (R$)': flow.investmentVolume,
        'Taxa Sucesso (%)': flow.successRate,
        'Variação Mensal (%)': 0, // Could calculate based on previous month
        'Data Exportação': new Date().toLocaleString('pt-BR')
      }))
    ];

    exportDashboardToCSV('investment-ecosystem', { tableData: csvData }, 'ecossistema_investimentos_overview');
  };

  const handleExportExcel = async () => {
    const excelData = [
      // KPIs Sheet
      ...kpiData.map((kpi, index) => ({
        'Planilha': 'KPIs Principais',
        'Ordem': index + 1,
        'KPI': kpi.title,
        'Valor': kpi.value,
        'Variação (%)': kpi.change,
        'Tendência': kpi.changeType,
        'Ícone': kpi.icon
      })),
      
      // States Analysis Sheet
      ...stateInvestmentData.map((state, index) => ({
        'Planilha': 'Análise Estados',
        'Ranking': index + 1,
        'Estado': state.state,
        'Investimento Total (R$)': state.investment,
        'Número Startups': state.startups,
        'Taxa Crescimento (%)': state.growth,
        'FinTech (R$)': state.sectors?.fintech || 0,
        'HealthTech (R$)': state.sectors?.healthtech || 0,
        'EdTech (R$)': state.sectors?.edtech || 0,
        'AgTech (R$)': state.sectors?.agtech || 0,
        'PropTech (R$)': state.sectors?.proptech || 0
      })),
      
      // Regional Benchmarking Sheet
      ...regionalComparisonData.map((region, index) => ({
        'Planilha': 'Benchmark Regional',
        'Posição': index + 1,
        'Região': region.region,
        'Volume Total (R$)': region.volume,
        'Total Startups': region.startups,
        'Crescimento Anual (%)': region.growth,
        'Volume per Startup (R$)': Math.round(region.volume / region.startups),
        'Comparação com Brasil': region.region === 'Brasil' ? 'Base' : 
          region.volume > 2847000000 ? 'Superior' : 'Inferior'
      }))
    ];

    exportToExcel(excelData, 'relatorio_completo_ecossistema_investimentos');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <Navigation />
        <main className="pt-32 pb-20 md:pb-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Visão Geral do Ecossistema de Investimentos
              </h1>
              <p className="text-muted-foreground">
                Carregando dados do ecossistema brasileiro...
              </p>
            </div>
            <LoadingSkeleton />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Navigation />
      <main className="pt-32 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-6">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Visão Geral do Ecossistema de Investimentos
              </h1>
              <p className="text-muted-foreground">
                Monitoramento da saúde e performance do ecossistema brasileiro de startups
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Clock" size={16} />
                <span>Atualizado às {lastUpdated?.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex items-center space-x-2 px-3 py-1 bg-success/10 text-success rounded-full text-sm">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span>Dados em tempo real</span>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpiData?.map((kpi, index) => (
              <KPICard
                key={index}
                title={kpi?.title}
                value={kpi?.value}
                change={kpi?.change}
                changeType={kpi?.changeType}
                icon={kpi?.icon}
                currency={kpi?.currency}
                suffix={kpi?.suffix}
              />
            ))}
          </div>

          {/* Main Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <InvestmentFlowChart data={investmentFlowData} timeRange="12m" />
            </div>
            <div>
              <RegionalComparison data={regionalComparisonData} />
            </div>
          </div>

          {/* Bottom Section - Updated to use StateInvestmentMap */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            <div className="lg:col-span-3">
              <StateInvestmentMap data={stateInvestmentData} />
            </div>
            <div>
              <EcosystemHealthScore 
                score={78} 
                metrics={ecosystemHealthMetrics} 
              />
            </div>
          </div>

          {/* Additional State Investment Analysis */}
          <div className="bg-card rounded-lg border border-border p-6 shadow-card mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <Icon name="BarChart3" className="text-primary" size={20} />
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Análise Regional Detalhada
                </h3>
                <p className="text-sm text-muted-foreground">
                  Detailed Regional Analysis | Insights por região brasileira
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Top Investment States */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-foreground">
                  Maiores Volumes | Top Investment Volume
                </h4>
                {stateInvestmentData?.sort((a, b) => b?.investment - a?.investment)?.slice(0, 5)?.map((state, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 px-3 bg-muted/20 rounded">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded font-mono">
                          {state?.state}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {({
                            'SP': 'São Paulo', 'RJ': 'Rio de Janeiro', 'MG': 'Minas Gerais',
                            'RS': 'Rio Grande do Sul', 'PR': 'Paraná'
                          }[state?.state] || state?.state)}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {state?.investment >= 1000000000 
                          ? `R$ ${(state?.investment / 1000000000)?.toFixed(1)}B` 
                          : `R$ ${(state?.investment / 1000000)?.toFixed(0)}M`}
                      </span>
                    </div>
                  ))}
              </div>

              {/* Fastest Growing States */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-foreground">
                  Maior Crescimento | Fastest Growing
                </h4>
                {stateInvestmentData?.sort((a, b) => b?.growth - a?.growth)?.slice(0, 5)?.map((state, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 px-3 bg-muted/20 rounded">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs bg-success/20 text-success px-2 py-1 rounded font-mono">
                          {state?.state}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {({
                            'SP': 'São Paulo', 'GO': 'Goiás', 'MG': 'Minas Gerais',
                            'SC': 'Santa Catarina', 'DF': 'Distrito Federal'
                          }[state?.state] || state?.state)}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-success">
                        +{state?.growth?.toFixed(1)}%
                      </span>
                    </div>
                  ))}
              </div>

              {/* Most Active States */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-foreground">
                  Mais Startups | Most Active
                </h4>
                {stateInvestmentData?.sort((a, b) => b?.startups - a?.startups)?.slice(0, 5)?.map((state, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 px-3 bg-muted/20 rounded">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs bg-purple-500/20 text-purple-600 px-2 py-1 rounded font-mono">
                          {state?.state}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {({
                            'SP': 'São Paulo', 'RJ': 'Rio de Janeiro', 'MG': 'Minas Gerais',
                            'RS': 'Rio Grande do Sul', 'PR': 'Paraná'
                          }[state?.state] || state?.state)}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {state?.startups}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Export Section - Add before Footer Info */}
          <div className="mt-8 bg-card border border-border rounded-lg p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Icon name="Download" size={24} className="text-primary mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Exportar Dados do Ecossistema</h3>
                  <p className="text-sm text-muted-foreground">
                    Baixe análises completas do ecossistema brasileiro de investimentos
                    <span className="text-xs block mt-1 text-muted-foreground/70">
                      Download comprehensive analysis of Brazilian investment ecosystem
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
            
            {/* Export Progress */}
            {isExporting && (
              <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                <div className="flex items-center space-x-2">
                  <Icon name="Loader2" size={16} className="text-primary animate-spin" />
                  <span className="text-sm text-primary font-medium">
                    Gerando relatório do ecossistema... Processando dados regionais.
                  </span>
                </div>
              </div>
            )}

            <div className="mt-4 text-xs text-muted-foreground border-t border-border pt-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <span className="font-medium text-foreground">PDF:</span> Relatório visual com mapas e análise regional
                </div>
                <div>
                  <span className="font-medium text-foreground">CSV:</span> Base de dados estruturada por estado e setor
                </div>
                <div>
                  <span className="font-medium text-foreground">Excel:</span> Análise multi-dimensional com benchmarking
                </div>
              </div>
            </div>
          </div>

          {/* Footer Info */}
          <div className="mt-8 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={16} className="text-primary mt-0.5" />
              <div className="text-sm">
                <p className="text-foreground font-medium mb-1">
                  Sobre os Dados | About the Data
                </p>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Os dados apresentados são coletados de fontes públicas e privadas, incluindo 
                  registros da CVM, BACEN, aceleradoras parceiras e plataformas de investimento. 
                  Informações em português com destaques em inglês para facilitar o entendimento internacional.
                </p>
                <p className="text-muted-foreground text-xs leading-relaxed mt-1">
                  Data collected from public and private sources including CVM, BACEN records, partner accelerators 
                  and investment platforms. Portuguese information with English highlights for international understanding.
                </p>
                <p className="text-muted-foreground text-xs mt-2">
                  Última atualização | Last update: {new Date()?.toLocaleDateString('pt-BR')} às {lastUpdated?.toLocaleTimeString('pt-BR')}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InvestmentEcosystemOverviewDashboard;