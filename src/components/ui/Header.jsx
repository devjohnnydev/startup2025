import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Select from './Select';

const Header = () => {
  const location = useLocation();
  const [timeRange, setTimeRange] = useState('12m');
  const [currency, setCurrency] = useState('BRL');
  const [region, setRegion] = useState('brazil');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const timeRangeOptions = [
    { value: '1m', label: '1 Month' },
    { value: '3m', label: '3 Months' },
    { value: '6m', label: '6 Months' },
    { value: '12m', label: '12 Months' },
    { value: '2y', label: '2 Years' },
    { value: '5y', label: '5 Years' },
  ];

  const currencyOptions = [
    { value: 'BRL', label: 'BRL (R$)' },
    { value: 'USD', label: 'USD ($)' },
    { value: 'EUR', label: 'EUR (€)' },
  ];

  const regionOptions = [
    { value: 'brazil', label: 'Brazil' },
    { value: 'latam', label: 'Latin America' },
    { value: 'global', label: 'Global' },
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 2000);
  };

  const getLastUpdateTime = () => {
    const now = new Date();
    return now?.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit',
      timeZone: 'America/Sao_Paulo'
    });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-100 bg-card border-b border-border shadow-card">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo Section */}
        <div className="flex items-center">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="TrendingUp" size={20} color="white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">
                Startup Investment Analytics
              </h1>
            </div>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center space-x-4">
          {/* Time Range Selector */}
          <div className="hidden md:block">
            <Select
              options={timeRangeOptions}
              value={timeRange}
              onChange={setTimeRange}
              placeholder="Select period"
              className="w-32"
            />
          </div>

          {/* Currency Selector */}
          <div className="hidden md:block">
            <Select
              options={currencyOptions}
              value={currency}
              onChange={setCurrency}
              placeholder="Currency"
              className="w-28"
            />
          </div>

          {/* Region Selector */}
          <div className="hidden lg:block">
            <Select
              options={regionOptions}
              value={region}
              onChange={setRegion}
              placeholder="Region"
              className="w-36"
            />
          </div>

          {/* Data Refresh Indicator */}
          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon 
                name="Clock" 
                size={16} 
                className={isRefreshing ? 'animate-spin' : ''} 
              />
              <span>Updated {getLastUpdateTime()}</span>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
              iconName={isRefreshing ? "Loader2" : "RefreshCw"}
              className={isRefreshing ? 'animate-spin' : ''}
            >
              <span className="hidden sm:inline">Refresh</span>
            </Button>
          </div>

          {/* Export & Share Controls */}
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              className="hidden md:flex"
            >
              Export
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              iconName="Share2"
              className="hidden md:flex"
            >
              Share
            </Button>

            {/* Mobile Menu */}
            <Button
              variant="ghost"
              size="sm"
              iconName="MoreVertical"
              className="md:hidden"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;