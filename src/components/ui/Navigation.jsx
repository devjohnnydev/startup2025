import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      label: 'Ecosystem Overview',
      path: '/investment-ecosystem-overview-dashboard',
      icon: 'BarChart3',
      analyticsId: 'ecosystem-overview',
      tooltip: 'Market context and regional performance benchmarks'
    },
    {
      label: 'Funding Analytics',
      path: '/startup-funding-analytics-dashboard',
      icon: 'TrendingUp',
      analyticsId: 'funding-analytics',
      tooltip: 'Funding pattern exploration and investment opportunities'
    },
    {
      label: 'Portfolio Performance',
      path: '/investor-portfolio-performance-dashboard',
      icon: 'PieChart',
      analyticsId: 'portfolio-performance',
      tooltip: 'Investment returns and portfolio health monitoring'
    },
    {
      label: 'Policy & ESG',
      path: '/policy-impact-esg-analytics-dashboard',
      icon: 'Shield',
      analyticsId: 'policy-esg',
      tooltip: 'Regulatory impact and sustainability compliance tracking'
    }
  ];

  const handleNavigation = (item) => {
    navigate(item?.path);
  };

  const isActive = (path) => {
    return location?.pathname === path;
  };

  return (
    <nav className="fixed top-16 left-0 right-0 z-100 bg-card border-b border-border shadow-card">
      <div className="px-6">
        <div className="flex items-center space-x-0">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item)}
              className={`
                relative flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-smooth
                hover:bg-muted/50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
                ${isActive(item?.path)
                  ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground border-b-2 border-transparent'
                }
              `}
              title={item?.tooltip}
            >
              <Icon 
                name={item?.icon} 
                size={18} 
                className={isActive(item?.path) ? 'text-primary' : 'text-current'} 
              />
              <span className="hidden sm:inline">{item?.label}</span>
              <span className="sm:hidden text-xs">{item?.label?.split(' ')?.[0]}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Mobile Bottom Navigation - Hidden on desktop */}
      <div className="fixed bottom-0 left-0 right-0 z-100 bg-card border-t border-border shadow-modal md:hidden">
        <div className="flex items-center justify-around py-2">
          {navigationItems?.map((item) => (
            <button
              key={`mobile-${item?.path}`}
              onClick={() => handleNavigation(item)}
              className={`
                flex flex-col items-center space-y-1 px-3 py-2 text-xs font-medium transition-smooth
                ${isActive(item?.path)
                  ? 'text-primary' :'text-muted-foreground'
                }
              `}
              title={item?.tooltip}
            >
              <Icon 
                name={item?.icon} 
                size={20} 
                className={isActive(item?.path) ? 'text-primary' : 'text-current'} 
              />
              <span className="text-[10px] leading-tight text-center">
                {item?.label?.includes(' ') ? item?.label?.split(' ')?.[0] : item?.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;