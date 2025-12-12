import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import Login from './pages/login';
import TeamAnalytics from './pages/team-analytics';
import ProjectManagementHub from './pages/project-management';
import UserDashboard from './pages/agent-workspace';
import SimulationDashboard from './pages/simulation-dashboard';
import Register from './pages/register';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          {/* Define your route here */}
          <Route path="/" element={<UserDashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/team-analytics" element={<TeamAnalytics />} />
          <Route path="/project-management-hub" element={<ProjectManagementHub />} />
          <Route path="/agent-workspace" element={<UserDashboard />} />
          <Route path="/simulation-dashboard" element={<SimulationDashboard />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
