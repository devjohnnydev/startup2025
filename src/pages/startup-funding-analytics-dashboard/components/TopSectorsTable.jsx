import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TopSectorsTable = ({ data }) => {
  const [sortBy, setSortBy] = useState('investmentVolume');
  const [sortOrder, setSortOrder] = useState('desc');

  const sectorsData = [
    {
      id: 1,
      sector: 'FinTech',
      investmentVolume: 2850000000,
      growthRate: 34.5,
      dealCount: 156,
      averageRoundSize: 18300000,
      topStartups: ['Nubank', 'Stone', 'PagSeguro'],
      trend: 'up',
      marketShare: 28.5
    },
    {
      id: 2,
      sector: 'HealthTech',
      investmentVolume: 1920000000,
      growthRate: 42.1,
      dealCount: 89,
      averageRoundSize: 21600000,
      topStartups: ['Teladoc', 'Alice', 'Dr. Consulta'],
      trend: 'up',
      marketShare: 19.2
    },
    {
      id: 3,
      sector: 'E-commerce',
      investmentVolume: 1650000000,
      growthRate: 18.7,
      dealCount: 134,
      averageRoundSize: 12300000,
      topStartups: ['Mercado Livre', 'Magazine Luiza', 'Via Varejo'],
      trend: 'stable',
      marketShare: 16.5
    },
    {
      id: 4,
      sector: 'EdTech',
      investmentVolume: 980000000,
      growthRate: 56.3,
      dealCount: 67,
      averageRoundSize: 14600000,
      topStartups: ['Arco', 'Descomplica', 'Veduca'],
      trend: 'up',
      marketShare: 9.8
    },
    {
      id: 5,
      sector: 'SaaS',
      investmentVolume: 875000000,
      growthRate: 29.4,
      dealCount: 78,
      averageRoundSize: 11200000,
      topStartups: ['RD Station', 'Conta Azul', 'Pipedrive'],
      trend: 'up',
      marketShare: 8.7
    },
    {
      id: 6,
      sector: 'Mobility',
      investmentVolume: 720000000,
      growthRate: -12.3,
      dealCount: 45,
      averageRoundSize: 16000000,
      topStartups: ['99', 'Loggi', 'iFood'],
      trend: 'down',
      marketShare: 7.2
    },
    {
      id: 7,
      sector: 'AgTech',
      investmentVolume: 540000000,
      growthRate: 38.9,
      dealCount: 34,
      averageRoundSize: 15900000,
      topStartups: ['Solinftec', 'Aegro', 'Jacto'],
      trend: 'up',
      marketShare: 5.4
    },
    {
      id: 8,
      sector: 'PropTech',
      investmentVolume: 420000000,
      growthRate: 25.1,
      dealCount: 28,
      averageRoundSize: 15000000,
      topStartups: ['QuintoAndar', 'Loft', 'Housi'],
      trend: 'up',
      marketShare: 4.2
    }
  ];

  const formatCurrency = (value) => {
    if (value >= 1000000000) {
      return `R$ ${(value / 1000000000)?.toFixed(1)}B`;
    } else if (value >= 1000000) {
      return `R$ ${(value / 1000000)?.toFixed(0)}M`;
    }
    return `R$ ${value?.toLocaleString('pt-BR')}`;
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getGrowthColor = (rate) => {
    if (rate > 30) return 'text-success';
    if (rate > 0) return 'text-warning';
    return 'text-error';
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const sortedData = [...sectorsData]?.sort((a, b) => {
    const aValue = a?.[sortBy];
    const bValue = b?.[sortBy];
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    }
    return aValue < bValue ? 1 : -1;
  });

  const SortIcon = ({ column }) => {
    if (sortBy !== column) return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    return <Icon name={sortOrder === 'asc' ? "ArrowUp" : "ArrowDown"} size={14} className="text-primary" />;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Icon name="BarChart3" size={24} className="text-primary mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-foreground">Setores com Melhor Performance</h3>
              <p className="text-sm text-muted-foreground">Volume de investimento e taxas de crescimento por setor</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              onClick={() => console.log('Export sectors data')}
            >
              Exportar
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="RefreshCw"
              onClick={() => console.log('Refresh data')}
            >
              Atualizar
            </Button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30">
            <tr>
              <th className="text-left p-4 text-sm font-semibold text-foreground">
                <button
                  onClick={() => handleSort('sector')}
                  className="flex items-center space-x-1 hover:text-primary transition-smooth"
                >
                  <span>Setor</span>
                  <SortIcon column="sector" />
                </button>
              </th>
              <th className="text-right p-4 text-sm font-semibold text-foreground">
                <button
                  onClick={() => handleSort('investmentVolume')}
                  className="flex items-center space-x-1 hover:text-primary transition-smooth ml-auto"
                >
                  <span>Volume de Investimento</span>
                  <SortIcon column="investmentVolume" />
                </button>
              </th>
              <th className="text-right p-4 text-sm font-semibold text-foreground">
                <button
                  onClick={() => handleSort('growthRate')}
                  className="flex items-center space-x-1 hover:text-primary transition-smooth ml-auto"
                >
                  <span>Taxa de Crescimento</span>
                  <SortIcon column="growthRate" />
                </button>
              </th>
              <th className="text-right p-4 text-sm font-semibold text-foreground">
                <button
                  onClick={() => handleSort('dealCount')}
                  className="flex items-center space-x-1 hover:text-primary transition-smooth ml-auto"
                >
                  <span>Nº de Deals</span>
                  <SortIcon column="dealCount" />
                </button>
              </th>
              <th className="text-right p-4 text-sm font-semibold text-foreground">
                <button
                  onClick={() => handleSort('averageRoundSize')}
                  className="flex items-center space-x-1 hover:text-primary transition-smooth ml-auto"
                >
                  <span>Ticket Médio</span>
                  <SortIcon column="averageRoundSize" />
                </button>
              </th>
              <th className="text-center p-4 text-sm font-semibold text-foreground">Tendência</th>
            </tr>
          </thead>
          <tbody>
            {sortedData?.map((sector, index) => (
              <tr 
                key={sector?.id} 
                className="border-b border-border hover:bg-muted/20 transition-smooth cursor-pointer"
                onClick={() => console.log('View sector details', sector?.sector)}
              >
                <td className="p-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-xs font-bold text-primary">#{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{sector?.sector}</p>
                      <p className="text-xs text-muted-foreground">
                        {sector?.marketShare}% do mercado
                      </p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-right">
                  <p className="font-semibold text-foreground">{formatCurrency(sector?.investmentVolume)}</p>
                  <div className="w-full bg-muted/30 rounded-full h-1.5 mt-1">
                    <div 
                      className="bg-primary h-1.5 rounded-full" 
                      style={{ width: `${sector?.marketShare}%` }}
                    ></div>
                  </div>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end">
                    <Icon 
                      name={getTrendIcon(sector?.trend)} 
                      size={16} 
                      className={`mr-1 ${getTrendColor(sector?.trend)}`} 
                    />
                    <span className={`font-semibold ${getGrowthColor(sector?.growthRate)}`}>
                      {sector?.growthRate > 0 ? '+' : ''}{sector?.growthRate}%
                    </span>
                  </div>
                </td>
                <td className="p-4 text-right">
                  <p className="font-medium text-foreground">{sector?.dealCount}</p>
                  <p className="text-xs text-muted-foreground">deals</p>
                </td>
                <td className="p-4 text-right">
                  <p className="font-medium text-foreground">{formatCurrency(sector?.averageRoundSize)}</p>
                </td>
                <td className="p-4 text-center">
                  <div className="flex items-center justify-center">
                    <Icon 
                      name={getTrendIcon(sector?.trend)} 
                      size={20} 
                      className={getTrendColor(sector?.trend)} 
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-border bg-muted/10">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Mostrando {sortedData?.length} setores</span>
          <div className="flex items-center space-x-4">
            <span>Total investido: R$ 10,0B</span>
            <span>Crescimento médio: +28,4%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopSectorsTable;