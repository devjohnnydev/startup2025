import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Navigation from '../../components/ui/Navigation';
import PortfolioSelector from './components/PortfolioSelector';
import BenchmarkToggle from './components/BenchmarkToggle';
import TimeHorizonPicker from './components/TimeHorizonPicker';
import PerformanceMethodSelector from './components/PerformanceMethodSelector';
import MetricsCard from './components/MetricsCard';
import PortfolioCompositionChart from './components/PortfolioCompositionChart';
import RiskReturnScatterPlot from './components/RiskReturnScatterPlot';
import PortfolioCompanyTable from './components/PortfolioCompanyTable';
import WaterfallChart from './components/WaterfallChart';
import { exportDashboardToPDF, exportDashboardToCSV, exportToExcel, captureChartAsImage } from '../../utils/exportUtils';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';



const InvestorPortfolioPerformanceDashboard = () => {
  const [selectedPortfolio, setSelectedPortfolio] = useState('all');
  const [selectedBenchmark, setSelectedBenchmark] = useState('market-index');
  const [selectedHorizon, setSelectedHorizon] = useState('3Y');
  const [selectedMethod, setSelectedMethod] = useState('irr');
  const [isExporting, setIsExporting] = useState(false);

  const metricsData = [
    {
      title: 'Valor Total do Portfólio',
      value: 'R$ 649M',
      change: '+18.2%',
      changeType: 'positive',
      icon: 'DollarSign',
      iconColor: 'bg-primary',
      subtitle: 'Valor atual de mercado | Current market value'
    },
    {
      title: 'Retornos Realizados',
      value: 'R$ 124M',
      change: '+32.4%',
      changeType: 'positive',
      icon: 'TrendingUp',
      iconColor: 'bg-success',
      subtitle: 'Distribuições em dinheiro recebidas | Cash distributions received'
    },
    {
      title: 'Ganhos Não Realizados',
      value: 'R$ 187M',
      change: '+12.8%',
      changeType: 'positive',
      icon: 'PieChart',
      iconColor: 'bg-secondary',
      subtitle: 'Valorização mark-to-market | Mark-to-market appreciation'
    },
    {
      title: 'Empresas do Portfólio',
      value: '47',
      change: '+3',
      changeType: 'positive',
      icon: 'Building2',
      iconColor: 'bg-accent',
      subtitle: 'Investimentos ativos | Active investments'
    },
    {
      title: 'Período Médio de Retenção',
      value: '4.2 anos',
      change: '+0.3',
      changeType: 'neutral',
      icon: 'Clock',
      iconColor: 'bg-warning',
      subtitle: 'Ponderado pelo tamanho do investimento | Weighted by investment size'
    },
    {
      title: 'Retornos Ajustados ao Risco',
      value: '24.7%',
      change: '+2.1%',
      changeType: 'positive',
      icon: 'Shield',
      iconColor: 'bg-primary',
      subtitle: 'Sharpe ratio: 1.8'
    }
  ];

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
      const compositionImage = await captureChartAsImage('#portfolio-composition-chart');
      if (compositionImage) {
        chartImages?.push({
          title: 'Composição do Portfólio',
          image: compositionImage
        });
      }

      const riskReturnImage = await captureChartAsImage('#risk-return-scatter');
      if (riskReturnImage) {
        chartImages?.push({
          title: 'Análise Risco vs Retorno',
          image: riskReturnImage
        });
      }

      const waterfallImage = await captureChartAsImage('#waterfall-chart');
      if (waterfallImage) {
        chartImages?.push({
          title: 'Análise Waterfall de Performance',
          image: waterfallImage
        });
      }
    } catch (error) {
      console.warn('Erro ao capturar gráficos:', error);
    }

    const exportData = {
      metrics: metricsData?.map(metric => ({
        title: metric?.title,
        value: metric?.value,
        change: metric?.change,
        description: metric?.subtitle
      })),
      charts: chartImages,
      tables: [
        {
          title: 'Resumo Executivo de Performance',
          data: {
            headers: ['Métrica', 'Valor', 'Variação', 'Benchmark'],
            rows: [
              ['Retorno Total (TIR)', '24.7%', '+8.3%', 'vs Mercado'],
              ['Múltiplo (MOIC)', '2.8x', '+0.3x', 'vs Meta'],
              ['Taxa de Sucesso', '68%', '32 de 47', 'empresas'],
              ['Volatilidade', '22.4%', '+4.2%', 'vs Mercado'],
              ['Índice Sharpe', '1.8', 'Excelente', 'Ajustado ao Risco'],
              ['Drawdown Máximo', '-15.3%', '8 meses', 'Recuperação']
            ]
          }
        }
      ],
      analysis: [
        'Portfolio apresenta performance superior ao benchmark de mercado em 8.3%',
        'Taxa de sucesso de 68% indica seleção eficaz de investimentos',
        'Índice Sharpe de 1.8 demonstra excelente relação risco-retorno',
        'Diversificação setorial adequada com concentração balanceada'
      ]
    };

    await exportDashboardToPDF('investor-portfolio', exportData, {
      period: `Horizonte: ${selectedHorizon} | Método: ${selectedMethod?.toUpperCase()}`,
      metadata: {
        portfolio: selectedPortfolio,
        benchmark: selectedBenchmark,
        method: selectedMethod
      }
    });
  };

  const handleExportCSV = async () => {
    const csvData = [
      // Portfolio metrics
      ...metricsData?.map(metric => ({
        Tipo: 'Métrica Portfolio',
        Categoria: metric?.title,
        Valor: metric?.value,
        Variação: metric?.change,
        Descrição: metric?.subtitle,
        Horizonte: selectedHorizon,
        Método: selectedMethod,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      })),
      
      // Performance summary
      {
        Tipo: 'Performance Summary',
        Categoria: 'Retorno Total (TIR)',
        Valor: '24.7%',
        'vs Benchmark': '+8.3%',
        Horizonte: selectedHorizon,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      },
      {
        Tipo: 'Performance Summary',
        Categoria: 'Múltiplo (MOIC)',
        Valor: '2.8x',
        'vs Meta': '+0.3x',
        Horizonte: selectedHorizon,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      },
      {
        Tipo: 'Risk Analysis',
        Categoria: 'Volatilidade Portfolio',
        Valor: '22.4%',
        'vs Mercado': '+4.2%',
        Horizonte: selectedHorizon,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      },
      {
        Tipo: 'Risk Analysis',
        Categoria: 'Índice Sharpe',
        Valor: '1.8',
        Qualificação: 'Excelente',
        Horizonte: selectedHorizon,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      }
    ];

    exportDashboardToCSV('investor-portfolio', { tableData: csvData }, 'performance_portfolio_investidores');
  };

  const handleExportExcel = async () => {
    const excelData = [
      // Executive Summary Sheet
      ...metricsData?.map((metric, index) => ({
        'Planilha': 'Resumo Executivo',
        'Ordem': index + 1,
        'Métrica': metric?.title,
        'Valor Atual': metric?.value,
        'Variação': metric?.change,
        'Tipo Variação': metric?.changeType,
        'Descrição': metric?.subtitle,
        'Ícone': metric?.icon
      })),
      
      // Performance Analysis Sheet
      {
        'Planilha': 'Análise de Performance',
        'Categoria': 'Retornos',
        'Métrica': 'TIR Total',
        'Valor': '24.7%',
        'Benchmark': 'Índice Mercado',
        'Outperformance': '+8.3%'
      },
      {
        'Planilha': 'Análise de Performance',
        'Categoria': 'Retornos',
        'Métrica': 'MOIC',
        'Valor': '2.8x',
        'Meta': '2.5x',
        'vs Meta': '+0.3x'
      },
      {
        'Planilha': 'Análise de Performance',
        'Categoria': 'Risco',
        'Métrica': 'Volatilidade',
        'Valor': '22.4%',
        'Benchmark': '18.2%',
        'Diferença': '+4.2%'
      },
      {
        'Planilha': 'Análise de Performance',
        'Categoria': 'Eficiência',
        'Métrica': 'Sharpe Ratio',
        'Valor': '1.8',
        'Classificação': 'Excelente',
        'Quartil': 'Q1'
      }
    ];

    exportToExcel(excelData, 'relatorio_performance_portfolio_completo');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Navigation />
      <main className="pt-32 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-6">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Dashboard de Performance de Portfólio de Investidores
            </h1>
            <p className="text-muted-foreground">
              Análises abrangentes para gestores de fundos de venture capital e investidores anjo para monitorar retornos de investimento e saúde do portfólio
              <span className="text-xs block mt-1 text-muted-foreground/70">
                Comprehensive analytics for venture capital fund managers and angel investors to monitor investment returns and portfolio health
              </span>
            </p>
          </div>

          {/* Global Controls - 24 Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <PortfolioSelector 
              selectedPortfolio={selectedPortfolio}
              onPortfolioChange={setSelectedPortfolio}
            />
            <BenchmarkToggle 
              selectedBenchmark={selectedBenchmark}
              onBenchmarkChange={setSelectedBenchmark}
            />
            <TimeHorizonPicker 
              selectedHorizon={selectedHorizon}
              onHorizonChange={setSelectedHorizon}
            />
            <PerformanceMethodSelector 
              selectedMethod={selectedMethod}
              onMethodChange={setSelectedMethod}
            />
          </div>

          {/* Executive Summary - Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
            {metricsData?.map((metric, index) => (
              <div key={index} className="xl:col-span-1 lg:col-span-1 md:col-span-1">
                <MetricsCard {...metric} />
              </div>
            ))}
          </div>

          {/* Central Visualization Area */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
            {/* Portfolio Composition Chart - 16 cols equivalent */}
            <div className="xl:col-span-2">
              <PortfolioCompositionChart />
            </div>
            
            {/* Portfolio Company Performance Table - 8 cols equivalent */}
            <div className="xl:col-span-1">
              <div className="h-full">
                <PortfolioCompanyTable />
              </div>
            </div>
          </div>

          {/* Risk-Return Analysis */}
          <div className="mb-8">
            <RiskReturnScatterPlot />
          </div>

          {/* Waterfall Chart - Portfolio Value Changes */}
          <div className="mb-8">
            <WaterfallChart />
          </div>

          {/* Additional Analytics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Summary */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Resumo de Performance</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div>
                    <div className="text-sm text-muted-foreground">Retorno Total (TIR) | Total Return (IRR)</div>
                    <div className="text-xl font-bold text-success">24.7%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">vs Benchmark</div>
                    <div className="text-sm font-medium text-success">+8.3%</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div>
                    <div className="text-sm text-muted-foreground">Múltiplo (MOIC) | Multiple (MOIC)</div>
                    <div className="text-xl font-bold text-primary">2.8x</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">vs Meta | vs Target</div>
                    <div className="text-sm font-medium text-success">+0.3x</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div>
                    <div className="text-sm text-muted-foreground">Taxa de Sucesso | Win Rate</div>
                    <div className="text-xl font-bold text-accent">68%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">32 de 47</div>
                    <div className="text-sm font-medium text-muted-foreground">empresas | companies</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Risk Metrics */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Análise de Risco</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div>
                    <div className="text-sm text-muted-foreground">Volatilidade do Portfólio | Portfolio Volatility</div>
                    <div className="text-xl font-bold text-warning">22.4%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">vs Mercado | vs Market</div>
                    <div className="text-sm font-medium text-warning">+4.2%</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div>
                    <div className="text-sm text-muted-foreground">Índice Sharpe | Sharpe Ratio</div>
                    <div className="text-xl font-bold text-success">1.8</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Ajustado ao Risco | Risk-Adjusted</div>
                    <div className="text-sm font-medium text-success">Excelente | Excellent</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div>
                    <div className="text-sm text-muted-foreground">Drawdown Máximo | Max Drawdown</div>
                    <div className="text-xl font-bold text-error">-15.3%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Tempo de Recuperação | Recovery Time</div>
                    <div className="text-sm font-medium text-muted-foreground">8 meses | 8 months</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Export Section */}
          <div className="mt-8 bg-card border border-border rounded-lg p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Icon name="Download" size={24} className="text-primary mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Exportar Relatórios</h3>
                  <p className="text-sm text-muted-foreground">
                    Baixe análises detalhadas de performance e dados do portfólio
                    <span className="text-xs block mt-1 text-muted-foreground/70">
                      Download detailed performance analysis and portfolio data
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
            
            {/* Export Progress & Help */}
            {isExporting && (
              <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                <div className="flex items-center space-x-2">
                  <Icon name="Loader2" size={16} className="text-primary animate-spin" />
                  <span className="text-sm text-primary font-medium">
                    Processando relatório de performance... Aguarde alguns segundos.
                  </span>
                </div>
              </div>
            )}

            <div className="mt-4 text-xs text-muted-foreground border-t border-border pt-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <span className="font-medium text-foreground">PDF:</span> Relatório executivo com gráficos de performance
                </div>
                <div>
                  <span className="font-medium text-foreground">CSV:</span> Dados estruturados para análise quantitativa
                </div>
                <div>
                  <span className="font-medium text-foreground">Excel:</span> Planilhas organizadas por categorias de análise
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InvestorPortfolioPerformanceDashboard;