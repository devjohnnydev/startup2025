import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import PolicyImpactESGAnalyticsDashboard from './pages/policy-impact-esg-analytics-dashboard';
import StartupFundingAnalyticsDashboard from './pages/startup-funding-analytics-dashboard';
import InvestorPortfolioPerformanceDashboard from './pages/investor-portfolio-performance-dashboard';
import InvestmentEcosystemOverviewDashboard from './pages/investment-ecosystem-overview-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<InvestmentEcosystemOverviewDashboard />} />
        <Route path="/policy-impact-esg-analytics-dashboard" element={<PolicyImpactESGAnalyticsDashboard />} />
        <Route path="/startup-funding-analytics-dashboard" element={<StartupFundingAnalyticsDashboard />} />
        <Route path="/investor-portfolio-performance-dashboard" element={<InvestorPortfolioPerformanceDashboard />} />
        <Route path="/investment-ecosystem-overview-dashboard" element={<InvestmentEcosystemOverviewDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
