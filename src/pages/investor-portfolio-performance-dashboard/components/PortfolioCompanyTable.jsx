import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const PortfolioCompanyTable = () => {
  const [sortField, setSortField] = useState('valuation');
  const [sortDirection, setSortDirection] = useState('desc');
  const [selectedCompanies, setSelectedCompanies] = useState([]);

  const companiesData = [
    {
      id: 1,
      name: 'NuBank',
      logo: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=40&h=40&fit=crop&crop=center',
      sector: 'Fintech',
      stage: 'Series D',
      valuation: 45800000000,
      investment: 85000000,
      currentValue: 124300000,
      multiple: 1.46,
      irr: 24.7,
      exitProbability: 85,
      lastFunding: '2024-03-15',
      status: 'performing'
    },
    {
      id: 2,
      name: 'iFood',
      logo: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=40&h=40&fit=crop&crop=center',
      sector: 'E-commerce',
      stage: 'Series F',
      valuation: 7200000000,
      investment: 110000000,
      currentValue: 145600000,
      multiple: 1.32,
      irr: 18.9,
      exitProbability: 78,
      lastFunding: '2024-01-22',
      status: 'performing'
    },
    {
      id: 3,
      name: 'Gympass',
      logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=40&h=40&fit=crop&crop=center',
      sector: 'Healthtech',
      stage: 'Series E',
      valuation: 2100000000,
      investment: 75000000,
      currentValue: 68200000,
      multiple: 0.91,
      irr: -4.2,
      exitProbability: 45,
      lastFunding: '2023-11-08',
      status: 'underperforming'
    },
    {
      id: 4,
      name: 'Creditas',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop&crop=center',
      sector: 'Fintech',
      stage: 'Series D',
      valuation: 4900000000,
      investment: 70000000,
      currentValue: 89600000,
      multiple: 1.28,
      irr: 15.3,
      exitProbability: 62,
      lastFunding: '2024-02-14',
      status: 'performing'
    },
    {
      id: 5,
      name: 'Loft',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=40&h=40&fit=crop&crop=center',
      sector: 'Proptech',
      stage: 'Series C',
      valuation: 2800000000,
      investment: 60000000,
      currentValue: 42300000,
      multiple: 0.71,
      irr: -12.8,
      exitProbability: 35,
      lastFunding: '2023-09-30',
      status: 'at-risk'
    },
    {
      id: 6,
      name: 'Arco Educação',
      logo: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=40&h=40&fit=crop&crop=center',
      sector: 'Edtech',
      stage: 'Public',
      valuation: 1200000000,
      investment: 80000000,
      currentValue: 96800000,
      multiple: 1.21,
      irr: 12.7,
      exitProbability: 90,
      lastFunding: '2024-06-12',
      status: 'performing'
    },
    {
      id: 7,
      name: 'Ebanx',
      logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=40&h=40&fit=crop&crop=center',
      sector: 'Fintech',
      stage: 'Series C',
      valuation: 1800000000,
      investment: 65000000,
      currentValue: 78400000,
      multiple: 1.21,
      irr: 11.9,
      exitProbability: 68,
      lastFunding: '2024-04-18',
      status: 'performing'
    },
    {
      id: 8,
      name: 'Loggi',
      logo: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=40&h=40&fit=crop&crop=center',
      sector: 'Logistics',
      stage: 'Series B',
      valuation: 980000000,
      investment: 45000000,
      currentValue: 32100000,
      multiple: 0.71,
      irr: -15.4,
      exitProbability: 28,
      lastFunding: '2023-12-05',
      status: 'at-risk'
    }
  ];

  const formatCurrency = (value) => {
    if (value >= 1000000000) {
      return `R$ ${(value / 1000000000)?.toFixed(1)}B`;
    } else if (value >= 1000000) {
      return `R$ ${(value / 1000000)?.toFixed(0)}M`;
    }
    return `R$ ${value?.toLocaleString()}`;
  };

  const formatPercentage = (value) => {
    return `${value > 0 ? '+' : ''}${value?.toFixed(1)}%`;
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      performing: { color: 'bg-success/10 text-success', label: 'Performing' },
      underperforming: { color: 'bg-warning/10 text-warning', label: 'Underperforming' },
      'at-risk': { color: 'bg-error/10 text-error', label: 'At Risk' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.performing;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedData = [...companiesData]?.sort((a, b) => {
    let aValue = a?.[sortField];
    let bValue = b?.[sortField];
    
    if (typeof aValue === 'string') {
      aValue = aValue?.toLowerCase();
      bValue = bValue?.toLowerCase();
    }
    
    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const getSortIcon = (field) => {
    if (sortField !== field) return 'ArrowUpDown';
    return sortDirection === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="Building2" size={18} className="text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Portfolio Companies</h3>
              <p className="text-sm text-muted-foreground">Performance tracking and analysis</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="Filter">
              Filter
            </Button>
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30">
            <tr>
              <th className="text-left p-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    className="rounded border-border"
                    onChange={(e) => {
                      if (e?.target?.checked) {
                        setSelectedCompanies(companiesData?.map(c => c?.id));
                      } else {
                        setSelectedCompanies([]);
                      }
                    }}
                  />
                  <span className="text-sm font-medium text-muted-foreground">Company</span>
                </div>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('valuation')}
                  className="flex items-center space-x-1 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <span>Valuation</span>
                  <Icon name={getSortIcon('valuation')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('multiple')}
                  className="flex items-center space-x-1 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <span>Multiple</span>
                  <Icon name={getSortIcon('multiple')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('irr')}
                  className="flex items-center space-x-1 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <span>IRR</span>
                  <Icon name={getSortIcon('irr')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('exitProbability')}
                  className="flex items-center space-x-1 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <span>Exit Probability</span>
                  <Icon name={getSortIcon('exitProbability')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <span className="text-sm font-medium text-muted-foreground">Status</span>
              </th>
              <th className="text-right p-4">
                <span className="text-sm font-medium text-muted-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedData?.map((company) => (
              <tr key={company?.id} className="border-b border-border hover:bg-muted/20 transition-smooth">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      className="rounded border-border"
                      checked={selectedCompanies?.includes(company?.id)}
                      onChange={(e) => {
                        if (e?.target?.checked) {
                          setSelectedCompanies([...selectedCompanies, company?.id]);
                        } else {
                          setSelectedCompanies(selectedCompanies?.filter(id => id !== company?.id));
                        }
                      }}
                    />
                    <Image
                      src={company?.logo}
                      alt={`${company?.name} logo`}
                      className="w-8 h-8 rounded-lg object-cover"
                    />
                    <div>
                      <div className="font-medium text-foreground">{company?.name}</div>
                      <div className="text-sm text-muted-foreground">{company?.sector} • {company?.stage}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="font-medium text-foreground">{formatCurrency(company?.valuation)}</div>
                  <div className="text-sm text-muted-foreground">
                    Invested: {formatCurrency(company?.investment)}
                  </div>
                </td>
                <td className="p-4">
                  <div className={`font-medium ${company?.multiple >= 1 ? 'text-success' : 'text-error'}`}>
                    {company?.multiple?.toFixed(2)}x
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {formatCurrency(company?.currentValue)}
                  </div>
                </td>
                <td className="p-4">
                  <div className={`font-medium ${company?.irr >= 0 ? 'text-success' : 'text-error'}`}>
                    {formatPercentage(company?.irr)}
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          company?.exitProbability >= 70 ? 'bg-success' :
                          company?.exitProbability >= 50 ? 'bg-warning' : 'bg-error'
                        }`}
                        style={{ width: `${company?.exitProbability}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground">{company?.exitProbability}%</span>
                  </div>
                </td>
                <td className="p-4">
                  {getStatusBadge(company?.status)}
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <Button variant="ghost" size="sm" iconName="Eye">
                      View
                    </Button>
                    <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {sortedData?.length} of {companiesData?.length} companies
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioCompanyTable;