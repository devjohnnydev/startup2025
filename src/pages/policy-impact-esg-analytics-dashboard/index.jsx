import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Navigation from '../../components/ui/Navigation';
import PolicyMetricsCard from './components/PolicyMetricsCard';
import ESGScoreBreakdown from './components/ESGScoreBreakdown';
import PolicyImpactChart from './components/PolicyImpactChart';
import GeographicHeatmap from './components/GeographicHeatmap';
import PolicyTimelineControl from './components/PolicyTimelineControl';
import Icon from '../../components/AppIcon';
import { exportDashboardToPDF, exportDashboardToCSV, exportToExcel, captureChartAsImage } from '../../utils/exportUtils';

import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';


const PolicyImpactESGAnalyticsDashboard = () => {
  const [selectedProgram, setSelectedProgram] = useState('startup-brasil');
  const [impactTimeframe, setImpactTimeframe] = useState('12m');
  const [esgCriteria, setESGCriteria] = useState('all');
  const [comparisonBaseline, setComparisonBaseline] = useState('pre-policy');
  const [isExporting, setIsExporting] = useState(false);

  // Mock data for top metrics
  const topMetrics = [
    {
      title: 'Score de Efetividade de Políticas',
      value: '87.3%',
      change: '+12.4%',
      changeType: 'positive',
      icon: 'Target',
      description: 'Performance geral do programa de políticas vs metas | Overall policy program performance vs targets',
      benchmark: 'Meta: 75%'
    },
    {
      title: 'Taxa de Conformidade ESG',
      value: '78.1%',
      change: '+8.7%',
      changeType: 'positive',
      icon: 'Shield',
      description: 'Startups que atendem aos critérios ESG | Startups meeting ESG criteria requirements',
      benchmark: 'Meta: 70%'
    },
    {
      title: 'Impacto na Geração de Empregos',
      value: '28.450',
      change: '+15.2%',
      changeType: 'positive',
      icon: 'Users',
      description: 'Empregos diretos criados através de programas de políticas | Direct jobs created through policy programs',
      benchmark: 'Meta: 25.000'
    },
    {
      title: 'Correlação do Índice de Inovação',
      value: '0.87',
      change: '+0.12',
      changeType: 'positive',
      icon: 'TrendingUp',
      description: 'Correlação entre investimento em políticas e inovação | Correlation between policy investment and innovation',
      benchmark: 'Meta: 0.75'
    }
  ];

  const programOptions = [
    { value: 'startup-brasil', label: 'Startup Brasil 2.0' },
    { value: 'inovativa-brasil', label: 'Inovativa Brasil' },
    { value: 'finep-startup', label: 'FINEP Startup' },
    { value: 'sebrae-up', label: 'SEBRAE UP' }
  ];

  const timeframeOptions = [
    { value: '6m', label: 'Últimos 6 Meses | Last 6 Months' },
    { value: '12m', label: 'Últimos 12 Meses | Last 12 Months' },
    { value: '24m', label: 'Últimos 24 Meses | Last 24 Months' },
    { value: '36m', label: 'Últimos 36 Meses | Last 36 Months' }
  ];

  const esgCriteriaOptions = [
    { value: 'all', label: 'Todos os Critérios ESG | All ESG Criteria' },
    { value: 'environmental', label: 'Apenas Ambiental | Environmental Only' },
    { value: 'social', label: 'Apenas Social | Social Only' },
    { value: 'governance', label: 'Apenas Governança | Governance Only' }
  ];

  const baselineOptions = [
    { value: 'pre-policy', label: 'Pré-Implementação de Políticas | Pre-Policy Implementation' },
    { value: 'post-policy', label: 'Pós-Implementação de Políticas | Post-Policy Implementation' },
    { value: 'regional-avg', label: 'Média Regional | Regional Average' },
    { value: 'international', label: 'Benchmark Internacional | International Benchmark' }
  ];

  const handleTimelineChange = (timeline) => {
    console.log('Timeline changed:', timeline);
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
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPDF = async () => {
    const chartImages = [];
    
    try {
      const policyImpactImage = await captureChartAsImage('#policy-impact-chart');
      if (policyImpactImage) {
        chartImages?.push({
          title: 'Gráfico de Impacto de Políticas',
          image: policyImpactImage
        });
      }

      const geographicImage = await captureChartAsImage('#geographic-heatmap');
      if (geographicImage) {
        chartImages?.push({
          title: 'Mapa de Calor Geográfico',
          image: geographicImage
        });
      }

      const esgBreakdownImage = await captureChartAsImage('#esg-score-breakdown');
      if (esgBreakdownImage) {
        chartImages?.push({
          title: 'Breakdown de Score ESG',
          image: esgBreakdownImage
        });
      }
    } catch (error) {
      console.warn('Erro ao capturar gráficos:', error);
    }

    const exportData = {
      metrics: topMetrics?.map(metric => ({
        title: metric?.title,
        value: metric?.value,
        change: metric?.change,
        description: metric?.description,
        benchmark: metric?.benchmark
      })),
      charts: chartImages,
      tables: [
        {
          title: 'Conformidade Regulatória por Lei',
          data: {
            headers: ['Regulamentação', 'Conformidade (%)', 'Status', 'Observações'],
            rows: [
              ['Lei Geral de Proteção de Dados (LGPD)', 94, 'Excelente', 'Acima do requisito mínimo'],
              ['Marco Legal das Startups', 87, 'Bom', 'Dentro do esperado'],
              ['Resolução CVM 588', 76, 'Atenção', 'Requer melhorias'],
              ['Lei de Inovação Tecnológica', 91, 'Excelente', 'Conformidade alta']
            ]
          }
        },
        {
          title: 'Métricas Principais de ESG',
          data: {
            headers: ['Métrica', 'Valor Atual', 'Variação', 'Meta', 'Status'],
            rows: topMetrics?.map(metric => [
              metric?.title,
              metric?.value,
              metric?.change,
              metric?.benchmark,
              metric?.changeType === 'positive' ? 'Atingido' : 'Em Progresso'
            ])
          }
        }
      ],
      analysis: [
        'Score geral de efetividade de políticas em 87.3%, superando meta de 75%',
        'Taxa de conformidade ESG de 78.1% indica progresso sólido em sustentabilidade',
        'Geração de 28.450 empregos diretos representa impacto social significativo',
        'Correlação de 0.87 entre investimento em políticas e inovação valida estratégia',
        'Recomendações incluem aumento de 15% em treinamento ESG e foco em regiões de baixo desempenho'
      ]
    };

    await exportDashboardToPDF('policy-esg', exportData, {
      period: `Programa: ${selectedProgram} | Período: ${impactTimeframe}`,
      metadata: {
        program: selectedProgram,
        timeframe: impactTimeframe,
        esgCriteria: esgCriteria,
        baseline: comparisonBaseline
      }
    });
  };

  const handleExportCSV = async () => {
    const csvData = [
      // Policy Metrics
      ...topMetrics?.map(metric => ({
        Tipo: 'Métrica de Política',
        Categoria: metric?.title,
        'Valor Atual': metric?.value,
        'Variação': metric?.change,
        'Tipo Variação': metric?.changeType,
        'Descrição': metric?.description,
        'Benchmark': metric?.benchmark,
        'Programa': selectedProgram,
        'Período': impactTimeframe,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      })),
      
      // Regulatory Compliance
      {
        Tipo: 'Conformidade Regulatória',
        Regulamentação: 'LGPD',
        'Conformidade (%)': 94,
        Status: 'Excelente',
        'Programa': selectedProgram,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      },
      {
        Tipo: 'Conformidade Regulatória',
        Regulamentação: 'Marco Legal das Startups',
        'Conformidade (%)': 87,
        Status: 'Bom',
        'Programa': selectedProgram,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      },
      {
        Tipo: 'Conformidade Regulatória',
        Regulamentação: 'Resolução CVM 588',
        'Conformidade (%)': 76,
        Status: 'Atenção',
        'Programa': selectedProgram,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      },
      {
        Tipo: 'Conformidade Regulatória',
        Regulamentação: 'Lei de Inovação Tecnológica',
        'Conformidade (%)': 91,
        Status: 'Excelente',
        'Programa': selectedProgram,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      },
      
      // Predictive Analytics
      {
        Tipo: 'Previsão',
        Categoria: 'Criação de Empregos Q1',
        'Valor Esperado': '+3.200',
        Confiança: '85%',
        'Programa': selectedProgram,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      },
      {
        Tipo: 'Previsão',
        Categoria: 'Conformidade ESG Q1',
        'Valor Esperado': '82.5%',
        Confiança: '78%',
        'Programa': selectedProgram,
        'Data Exportação': new Date()?.toLocaleString('pt-BR')
      }
    ];

    exportDashboardToCSV('policy-esg', { tableData: csvData }, 'analise_impacto_politicas_esg');
  };

  const handleExportExcel = async () => {
    const excelData = [
      // Policy Effectiveness Sheet
      ...topMetrics?.map((metric, index) => ({
        'Planilha': 'Efetividade Políticas',
        'Ordem': index + 1,
        'Métrica': metric?.title,
        'Valor Atual': metric?.value,
        'Variação': metric?.change,
        'Tendência': metric?.changeType,
        'Meta/Benchmark': metric?.benchmark,
        'Status': metric?.changeType === 'positive' ? 'Atingido' : 'Em Progresso',
        'Descrição': metric?.description
      })),
      
      // Regulatory Compliance Sheet
      {
        'Planilha': 'Conformidade Regulatória',
        'Regulamentação': 'Lei Geral de Proteção de Dados (LGPD)',
        'Conformidade (%)': 94,
        'Status': 'Excelente',
        'Gap para 100%': 6,
        'Prioridade': 'Baixa'
      },
      {
        'Planilha': 'Conformidade Regulatória',
        'Regulamentação': 'Marco Legal das Startups',
        'Conformidade (%)': 87,
        'Status': 'Bom',
        'Gap para 100%': 13,
        'Prioridade': 'Média'
      },
      {
        'Planilha': 'Conformidade Regulatória',
        'Regulamentação': 'Resolução CVM 588',
        'Conformidade (%)': 76,
        'Status': 'Atenção',
        'Gap para 100%': 24,
        'Prioridade': 'Alta'
      },
      {
        'Planilha': 'Conformidade Regulatória',
        'Regulamentação': 'Lei de Inovação Tecnológica',
        'Conformidade (%)': 91,
        'Status': 'Excelente',
        'Gap para 100%': 9,
        'Prioridade': 'Baixa'
      },
      
      // ESG Analysis Sheet
      {
        'Planilha': 'Análise ESG',
        'Critério': 'Environmental',
        'Score Atual': 75,
        'Meta': 80,
        'Gap': 5,
        'Ações Recomendadas': 'Aumentar programas de sustentabilidade'
      },
      {
        'Planilha': 'Análise ESG',
        'Critério': 'Social',
        'Score Atual': 82,
        'Meta': 85,
        'Gap': 3,
        'Ações Recomendadas': 'Expandir programas sociais'
      },
      {
        'Planilha': 'Análise ESG',
        'Critério': 'Governance',
        'Score Atual': 89,
        'Meta': 90,
        'Gap': 1,
        'Ações Recomendadas': 'Manter práticas atuais'
      }
    ];

    exportToExcel(excelData, 'relatorio_completo_politicas_esg');
  };

  const handleExportReport = () => {
    handleExportData('pdf');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Navigation />
      <main className="pt-32 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-6">
          {/* Dashboard Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Análise de Impacto de Políticas e ESG
                </h1>
                <p className="text-muted-foreground">
                  Meça a efetividade regulatória, conformidade de sustentabilidade e impacto social das intervenções no ecossistema de startups
                  <span className="text-xs block mt-1 text-muted-foreground/70">
                    Measure regulatory effectiveness, sustainability compliance, and social impact of startup ecosystem interventions
                  </span>
                </p>
              </div>
              <div className="flex items-center space-x-2 mt-4 lg:mt-0">
                <Icon name="Calendar" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Última atualização: {new Date()?.toLocaleDateString('pt-BR')} às {new Date()?.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>

            {/* Control Panel */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <Select
                label="Programa de Políticas | Policy Program"
                options={programOptions}
                value={selectedProgram}
                onChange={setSelectedProgram}
              />
              <Select
                label="Período de Impacto | Impact Timeframe"
                options={timeframeOptions}
                value={impactTimeframe}
                onChange={setImpactTimeframe}
              />
              <Select
                label="Filtro de Critérios ESG | ESG Criteria Filter"
                options={esgCriteriaOptions}
                value={esgCriteria}
                onChange={setESGCriteria}
              />
              <Select
                label="Linha de Base de Comparação | Comparison Baseline"
                options={baselineOptions}
                value={comparisonBaseline}
                onChange={setComparisonBaseline}
              />
            </div>
          </div>

          {/* Top Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {topMetrics?.map((metric, index) => (
              <PolicyMetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                description={metric?.description}
                benchmark={metric?.benchmark}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
            {/* Main Visualization Area (9 cols) */}
            <div className="lg:col-span-9 space-y-8">
              <PolicyImpactChart />
              <GeographicHeatmap />
            </div>

            {/* Right Sidebar (3 cols) */}
            <div className="lg:col-span-3">
              <ESGScoreBreakdown />
            </div>
          </div>

          {/* Export Section */}
          <div className="mb-8 bg-card border border-border rounded-lg p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Icon name="Download" size={24} className="text-primary mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Exportar Análise de Políticas</h3>
                  <p className="text-sm text-muted-foreground">
                    Baixe relatórios de conformidade regulatória e impacto ESG
                    <span className="text-xs block mt-1 text-muted-foreground/70">
                      Download regulatory compliance reports and ESG impact analysis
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
            
            {/* Export Status */}
            {isExporting && (
              <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                <div className="flex items-center space-x-2">
                  <Icon name="Loader2" size={16} className="text-primary animate-spin" />
                  <span className="text-sm text-primary font-medium">
                    Compilando análise de conformidade e impacto ESG...
                  </span>
                </div>
              </div>
            )}

            <div className="mt-4 text-xs text-muted-foreground border-t border-border pt-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <span className="font-medium text-foreground">PDF:</span> Relatório executivo com conformidade e predições
                </div>
                <div>
                  <span className="font-medium text-foreground">CSV:</span> Dados de conformidade regulatória estruturados
                </div>
                <div>
                  <span className="font-medium text-foreground">Excel:</span> Análise multi-critério ESG com recomendações
                </div>
              </div>
            </div>
          </div>

          {/* Policy Timeline Control */}
          <div className="mb-8">
            <PolicyTimelineControl 
              onTimelineChange={handleTimelineChange}
              onExportReport={handleExportReport}
            />
          </div>

          {/* Additional Analytics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Predictive Analytics */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-foreground">Modelagem Preditiva de Políticas</h3>
                <Icon name="Brain" size={20} className="text-primary" />
              </div>
              
              <div className="space-y-4">
                <div className="bg-muted/30 rounded-lg p-4">
                  <h4 className="font-medium text-foreground mb-2">Previsão do Próximo Trimestre</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Criação de Empregos Esperada | Expected Job Creation</p>
                      <p className="text-xl font-bold text-success">+3.200</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Conformidade ESG | ESG Compliance</p>
                      <p className="text-xl font-bold text-accent">82.5%</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-muted/30 rounded-lg p-4">
                  <h4 className="font-medium text-foreground mb-2">Recomendações de Otimização de Políticas</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <Icon name="ArrowRight" size={14} className="mt-0.5 flex-shrink-0" />
                      <span>Aumentar orçamento de treinamento ESG em 15% para melhor conformidade</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Icon name="ArrowRight" size={14} className="mt-0.5 flex-shrink-0" />
                      <span>Focar em regiões com baixo desempenho (BA, PE) para intervenções direcionadas</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Icon name="ArrowRight" size={14} className="mt-0.5 flex-shrink-0" />
                      <span>Estender cronograma de políticas em 6 meses para impacto máximo</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Regulatory Compliance Dashboard */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-foreground">Status de Conformidade Regulatória</h3>
                <Icon name="FileCheck" size={20} className="text-primary" />
              </div>
              
              <div className="space-y-4">
                {[
                  { regulation: 'Lei Geral de Proteção de Dados (LGPD)', compliance: 94, status: 'excellent' },
                  { regulation: 'Marco Legal das Startups', compliance: 87, status: 'good' },
                  { regulation: 'Resolução CVM 588', compliance: 76, status: 'warning' },
                  { regulation: 'Lei de Inovação Tecnológica', compliance: 91, status: 'excellent' }
                ]?.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground font-medium">{item?.regulation}</span>
                      <span className={`font-bold ${
                        item?.status === 'excellent' ? 'text-success' :
                        item?.status === 'good' ? 'text-accent' :
                        item?.status === 'warning' ? 'text-warning' : 'text-error'
                      }`}>
                        {item?.compliance}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${
                          item?.status === 'excellent' ? 'bg-success' :
                          item?.status === 'good' ? 'bg-accent' :
                          item?.status === 'warning' ? 'bg-warning' : 'bg-error'
                        }`}
                        style={{ width: `${item?.compliance}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Score Geral de Conformidade | Overall Compliance Score</span>
                  <span className="text-2xl font-bold text-success">87%</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Acima do limite de requisitos regulatórios | Above regulatory requirements threshold
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PolicyImpactESGAnalyticsDashboard;