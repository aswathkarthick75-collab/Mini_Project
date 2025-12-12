import React from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ActivityFeed from './components/ActivityFeed';
import ProjectSummaryCards from './components/ProjectSummaryCards';
import SimulationControls from './components/SimulationControls';
import AgentStatusIndicators from './components/AgentStatusIndicators';
import PerformanceMetrics from './components/PerformanceMetrics';
import NotificationCenter from './components/NotificationCenter';

const SimulationDashboard = () => {
    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <Breadcrumb />

                    {/* Page Header with Notification Center */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-foreground">Simulation Dashboard</h1>
                            <p className="text-muted-foreground mt-2">
                                Monitor and manage AI agent activities across development workflows
                            </p>
                        </div>
                        <NotificationCenter />
                    </div>

                    {/* Simulation Controls */}
                    <div className="mb-8">
                        <SimulationControls />
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
                        {/* Left Column - Activity Feed */}
                        <div className="xl:col-span-2">
                            <ActivityFeed />
                        </div>

                        {/* Right Column - Agent Status */}
                        <div className="xl:col-span-1">
                            <AgentStatusIndicators />
                        </div>
                    </div>

                    {/* Project Summary Cards */}
                    <div className="mb-8">
                        <ProjectSummaryCards />
                    </div>

                    {/* Performance Metrics */}
                    <div className="mb-8">
                        <PerformanceMetrics />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SimulationDashboard;