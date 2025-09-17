import jsPDF from 'jspdf';
import 'jspdf-autotable';
import html2canvas from 'html2canvas';
import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import { format } from 'date-fns';

/**
 * Comprehensive Export Utilities for Investment Dashboard Analytics
 * Supports PDF, CSV, and Excel export formats with Portuguese localization
 */

// Utility functions for formatting Brazilian currency and numbers
export const formatCurrency = (value, currency = 'BRL') => {
  if (!value && value !== 0) return 'N/A';
  
  const numValue = typeof value === 'string' ? parseFloat(value?.replace(/[R$\s.,]/g, '')?.replace(',', '.')) : value;
  
  if (currency === 'BRL') {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    })?.format(numValue);
  }
  
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })?.format(numValue);
};

export const formatNumber = (value, decimals = 0) => {
  if (!value && value !== 0) return 'N/A';
  const numValue = typeof value === 'string' ? parseFloat(value?.replace(/[^\d.-]/g, '')) : value;
  
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })?.format(numValue);
};

export const formatPercentage = (value, decimals = 1) => {
  if (!value && value !== 0) return 'N/A';
  const numValue = typeof value === 'string' ? parseFloat(value?.replace(/[^\d.-]/g, '')) : value;
  
  return new Intl.NumberFormat('pt-BR', {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })?.format(numValue / 100);
};

// PDF Export Utilities
class PDFExporter {
  constructor() {
    this.doc = null;
    this.currentY = 20;
    this.pageWidth = 210; // A4 width in mm
    this.pageHeight = 297; // A4 height in mm
    this.margins = { left: 20, right: 20, top: 20, bottom: 20 };
  }

  initialize(orientation = 'portrait') {
    this.doc = new jsPDF({
      orientation: orientation,
      unit: 'mm',
      format: 'a4'
    });
    
    this.currentY = this.margins?.top;
    return this.doc;
  }

  addHeader(title, subtitle, metadata = {}) {
    if (!this.doc) return;

    // Main title
    this.doc?.setFontSize(22);
    this.doc?.setTextColor(0, 51, 102); // Dark blue
    this.doc?.text(title, this.margins?.left, this.currentY);
    this.currentY += 10;

    // Subtitle
    if (subtitle) {
      this.doc?.setFontSize(14);
      this.doc?.setTextColor(102, 102, 102); // Gray
      this.doc?.text(subtitle, this.margins?.left, this.currentY);
      this.currentY += 8;
    }

    // Metadata section
    this.doc?.setFontSize(10);
    this.doc?.setTextColor(51, 51, 51); // Dark gray
    
    const timestamp = format(new Date(), 'dd/MM/yyyy \'às\' HH:mm');
    this.doc?.text(`Gerado em: ${timestamp}`, this.margins?.left, this.currentY);
    
    if (metadata?.period) {
      this.doc?.text(`Período: ${metadata?.period}`, this.margins?.left + 80, this.currentY);
    }
    
    this.currentY += 6;

    // Add separator line
    this.doc?.setDrawColor(200, 200, 200);
    this.doc?.line(this.margins?.left, this.currentY, this.pageWidth - this.margins?.right, this.currentY);
    this.currentY += 10;
  }

  addSection(title, data, type = 'metrics') {
    if (!this.doc) return;

    // Check if we need a new page
    if (this.currentY > this.pageHeight - 50) {
      this.doc?.addPage();
      this.currentY = this.margins?.top;
    }

    // Section title
    this.doc?.setFontSize(16);
    this.doc?.setTextColor(0, 51, 102);
    this.doc?.text(title, this.margins?.left, this.currentY);
    this.currentY += 8;

    switch (type) {
      case 'metrics':
        this.addMetricsTable(data);
        break;
      case 'table':
        this.addDataTable(data);
        break;
      case 'chart':
        this.addChartImage(data);
        break;
      default:
        this.addGenericContent(data);
    }

    this.currentY += 10;
  }

  addMetricsTable(metrics) {
    if (!this.doc || !metrics || !Array.isArray(metrics)) return;

    const tableData = metrics?.map(metric => [
      metric?.title || metric?.name || '',
      metric?.value || '',
      metric?.change || '',
      metric?.benchmark || metric?.description || ''
    ]);

    this.doc?.autoTable({
      head: [['Métrica', 'Valor', 'Variação', 'Descrição']],
      body: tableData,
      startY: this.currentY,
      margin: { left: this.margins?.left, right: this.margins?.right },
      styles: {
        fontSize: 10,
        cellPadding: 3
      },
      headStyles: {
        fillColor: [0, 51, 102],
        textColor: [255, 255, 255],
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245]
      },
      didDrawPage: (data) => {
        this.currentY = data?.cursor?.y + 5;
      }
    });
  }

  addDataTable(data) {
    if (!this.doc || !data || (!Array.isArray(data?.rows) && !Array.isArray(data))) return;

    const tableData = Array.isArray(data) ? data : data?.rows;
    const headers = data?.headers || Object.keys(tableData?.[0] || {});

    const formattedData = tableData?.map(row => {
      if (Array.isArray(row)) return row;
      return headers?.map(header => {
        let value = row?.[header];
        if (typeof value === 'number') {
          if (header?.toLowerCase()?.includes('currency') || header?.toLowerCase()?.includes('valor')) {
            return formatCurrency(value);
          }
          if (header?.toLowerCase()?.includes('percent') || header?.toLowerCase()?.includes('%')) {
            return formatPercentage(value);
          }
          return formatNumber(value);
        }
        return value || '';
      });
    });

    this.doc?.autoTable({
      head: [headers],
      body: formattedData,
      startY: this.currentY,
      margin: { left: this.margins?.left, right: this.margins?.right },
      styles: {
        fontSize: 9,
        cellPadding: 2,
        overflow: 'linebreak'
      },
      headStyles: {
        fillColor: [0, 51, 102],
        textColor: [255, 255, 255],
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: [250, 250, 250]
      },
      didDrawPage: (data) => {
        this.currentY = data?.cursor?.y + 5;
      }
    });
  }

  addChartImage(imageDataUrl) {
    if (!this.doc || !imageDataUrl) return;

    try {
      const imgWidth = 160;
      const imgHeight = 90;
      
      // Check if we need a new page
      if (this.currentY + imgHeight > this.pageHeight - this.margins?.bottom) {
        this.doc?.addPage();
        this.currentY = this.margins?.top;
      }

      this.doc?.addImage(imageDataUrl, 'PNG', this.margins?.left, this.currentY, imgWidth, imgHeight);
      this.currentY += imgHeight + 10;
    } catch (error) {
      console.warn('Error adding chart image to PDF:', error);
      this.doc?.setFontSize(10);
      this.doc?.setTextColor(150, 150, 150);
      this.doc?.text('Gráfico não disponível nesta exportação', this.margins?.left, this.currentY);
      this.currentY += 10;
    }
  }

  addFooter() {
    if (!this.doc) return;

    const pageCount = this.doc?.internal?.getNumberOfPages();
    
    for (let i = 1; i <= pageCount; i++) {
      this.doc?.setPage(i);
      
      // Footer line
      this.doc?.setDrawColor(200, 200, 200);
      this.doc?.line(this.margins?.left, this.pageHeight - 15, this.pageWidth - this.margins?.right, this.pageHeight - 15);
      
      // Footer text
      this.doc?.setFontSize(8);
      this.doc?.setTextColor(102, 102, 102);
      this.doc?.text(
        'Gerado por Dashboard de Análise de Investimentos em Startups - Dados confidenciais',
        this.margins?.left,
        this.pageHeight - 10
      );
      
      // Page number
      this.doc?.text(
        `Página ${i} de ${pageCount}`,
        this.pageWidth - this.margins?.right - 20,
        this.pageHeight - 10
      );
    }
  }

  save(filename) {
    if (!this.doc) return;
    
    this.addFooter();
    const finalFilename = `${filename}_${format(new Date(), 'yyyy-MM-dd_HH-mm')}.pdf`;
    this.doc?.save(finalFilename);
  }
}

// CSV Export Utilities
export const exportToCSV = (data, filename, options = {}) => {
  try {
    if (!data || !Array.isArray(data)) {
      console.error('Invalid data for CSV export');
      return;
    }

    const csvOptions = {
      delimiter: options?.delimiter || ',',
      header: options?.header !== false,
      skipEmptyLines: options?.skipEmptyLines !== false,
      ...options
    };

    // Process data for CSV format
    const processedData = data?.map(row => {
      const processedRow = {};
      Object.keys(row)?.forEach(key => {
        let value = row?.[key];
        
        // Format numbers and currency for CSV
        if (typeof value === 'number') {
          if (key?.toLowerCase()?.includes('currency') || key?.toLowerCase()?.includes('valor')) {
            value = formatCurrency(value)?.replace(/[R$\s]/g, '');
          } else if (key?.toLowerCase()?.includes('percent')) {
            value = formatPercentage(value);
          } else {
            value = formatNumber(value, 2);
          }
        }
        
        processedRow[key] = value;
      });
      return processedRow;
    });

    const csv = Papa?.unparse(processedData, csvOptions);
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const finalFilename = `${filename}_${format(new Date(), 'yyyy-MM-dd_HH-mm')}.csv`;
    
    saveAs(blob, finalFilename);
    return true;
  } catch (error) {
    console.error('Error exporting CSV:', error);
    return false;
  }
};

// Chart capture utilities
export const captureChartAsImage = async (elementId, options = {}) => {
  try {
    const element = document.getElementById(elementId) || document.querySelector(elementId);
    if (!element) {
      console.warn(`Element ${elementId} not found for chart capture`);
      return null;
    }

    const canvas = await html2canvas(element, {
      scale: options?.scale || 2,
      backgroundColor: options?.backgroundColor || '#ffffff',
      logging: false,
      allowTaint: true,
      useCORS: true,
      ...options
    });

    return canvas?.toDataURL('image/png');
  } catch (error) {
    console.error('Error capturing chart:', error);
    return null;
  }
};

// Main export functions for dashboard use
export const exportDashboardToPDF = async (dashboardType, data, options = {}) => {
  try {
    const exporter = new PDFExporter();
    exporter?.initialize(options?.orientation || 'portrait');

    // Dashboard-specific configurations
    const dashboardConfigs = {
      'startup-funding': {
        title: 'Relatório de Análise de Funding de Startups',
        subtitle: 'Padrões de financiamento e progressão de estágios no ecossistema brasileiro'
      },
      'investor-portfolio': {
        title: 'Relatório de Performance de Portfólio de Investidores',
        subtitle: 'Análises de retorno de investimento e saúde do portfólio'
      },
      'investment-ecosystem': {
        title: 'Relatório do Ecossistema de Investimentos',
        subtitle: 'Visão geral da saúde e performance do ecossistema brasileiro'
      },
      'policy-esg': {
        title: 'Relatório de Impacto de Políticas e ESG',
        subtitle: 'Efetividade regulatória e conformidade de sustentabilidade'
      }
    };

    const config = dashboardConfigs?.[dashboardType] || {
      title: 'Relatório de Análise de Investimentos',
      subtitle: 'Dashboard de análise de investimentos em startups'
    };

    // Add header
    exporter?.addHeader(config?.title, config?.subtitle, {
      period: options?.period,
      ...options?.metadata
    });

    // Add sections based on data structure
    if (data?.metrics) {
      exporter?.addSection('Métricas Principais', data?.metrics, 'metrics');
    }

    if (data?.charts) {
      for (const chart of data?.charts) {
        if (chart?.image) {
          exporter?.addSection(chart?.title, chart?.image, 'chart');
        }
      }
    }

    if (data?.tables) {
      for (const table of data?.tables) {
        exporter?.addSection(table?.title, table?.data, 'table');
      }
    }

    if (data?.analysis) {
      exporter?.addSection('Análise Detalhada', data?.analysis, 'content');
    }

    // Save PDF
    const filename = `relatorio_${dashboardType}`;
    exporter?.save(filename);
    return true;
  } catch (error) {
    console.error('Error exporting dashboard to PDF:', error);
    return false;
  }
};

export const exportDashboardToCSV = (dashboardType, data, filename) => {
  try {
    // Combine all tabular data from dashboard
    const combinedData = [];

    if (data?.metrics) {
      data?.metrics?.forEach(metric => {
        combinedData?.push({
          Tipo: 'Métrica',
          Nome: metric?.title || metric?.name,
          Valor: metric?.value,
          'Variação (%)': metric?.change,
          Descrição: metric?.description || metric?.benchmark
        });
      });
    }

    if (data?.tableData) {
      data?.tableData?.forEach(row => {
        combinedData?.push({
          Tipo: 'Dados',
          ...row
        });
      });
    }

    if (combinedData?.length === 0) {
      console.warn('No data available for CSV export');
      return false;
    }

    const csvFilename = filename || `dados_${dashboardType}`;
    return exportToCSV(combinedData, csvFilename);
  } catch (error) {
    console.error('Error exporting dashboard to CSV:', error);
    return false;
  }
};

// Excel-style CSV export with multiple sheets simulation
export const exportToExcel = (data, filename) => {
  try {
    const workbookData = [];
    
    // Add metadata sheet
    workbookData?.push(['RELATÓRIO DE ANÁLISE DE INVESTIMENTOS']);
    workbookData?.push(['Gerado em:', format(new Date(), 'dd/MM/yyyy HH:mm:ss')]);
    workbookData?.push(['Dashboard:', 'Análise de Investimentos em Startups']);
    workbookData?.push([]); // Empty row

    // Add main data
    if (data && Array.isArray(data)) {
      const headers = Object.keys(data?.[0] || {});
      workbookData?.push(headers);
      
      data?.forEach(row => {
        const rowData = headers?.map(header => {
          let value = row?.[header];
          if (typeof value === 'number') {
            return value?.toLocaleString('pt-BR');
          }
          return value || '';
        });
        workbookData?.push(rowData);
      });
    }

    // Convert to CSV format
    const csv = Papa?.unparse(workbookData, {
      delimiter: ',',
      header: false
    });

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const finalFilename = `${filename || 'relatorio'}_${format(new Date(), 'yyyy-MM-dd_HH-mm')}.csv`;
    
    saveAs(blob, finalFilename);
    return true;
  } catch (error) {
    console.error('Error exporting to Excel format:', error);
    return false;
  }
};

export default {
  formatCurrency,
  formatNumber,
  formatPercentage,
  exportToCSV,
  exportDashboardToPDF,
  exportDashboardToCSV,
  exportToExcel,
  captureChartAsImage,
  PDFExporter
};