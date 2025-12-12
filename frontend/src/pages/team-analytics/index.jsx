import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import PerformanceMetricsCard from './components/PerformanceMetricsCard';
import ProductivityChart from './components/ProductivityChart';
import AgentPerformanceTable from './components/AgentPerformanceTable';
import WorkflowOptimizationPanel from './components/WorkflowOptimizationPanel';
import TeamCompositionAnalysis from './components/TeamCompositionAnalysis';
import HistoricalDataVisualization from './components/HistoricalDataVisualization';

const TeamAnalytics = () => {
    const [selectedProject, setSelectedProject] = useState('all');
    const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
    const [activeView, setActiveView] = useState('overview');

    const projectOptions = [
        { value: 'all', label: 'All Projects' },
        { value: 'web-app', label: 'E-commerce Web App' },
        { value: 'mobile-app', label: 'Mobile Banking App' },
        { value: 'api-service', label: 'Payment API Service' },
        { value: 'dashboard', label: 'Analytics Dashboard' }
    ];

    const timeframeOptions = [
        { value: '7d', label: 'Last 7 Days' },
        { value: '30d', label: 'Last 30 Days' },
        { value: '90d', label: 'Last 90 Days' },
        { value: '1y', label: 'Last Year' }
    ];

    const metricsData = [
        {
            title: 'Code Generation Rate',
            value: '2,847',
            change: '+12.5%',
            changeType: 'positive',
            icon: 'Code',
            color: 'blue'
        },
        {
            title: 'Review Completion Time',
            value: '4.2h',
            change: '-8.3%',
            changeType: 'positive',
            icon: 'Clock',
            color: 'green'
        },
        {
            title: 'Bug Resolution Speed',
            value: '1.8d',
            change: '-15.2%',
            changeType: 'positive',
            icon: 'Bug',
            color: 'orange'
        },
        {
            title: 'Deployment Frequency',
            value: '18/week',
            change: '+22.1%',
            changeType: 'positive',
            icon: 'Rocket',
            color: 'purple'
        },
        {
            title: 'Team Efficiency',
            value: '94.2%',
            change: '+5.7%',
            changeType: 'positive',
            icon: 'TrendingUp',
            color: 'green'
        },
        {
            title: 'Technical Debt',
            value: '12.3%',
            change: '-3.1%',
            changeType: 'positive',
            icon: 'AlertTriangle',
            color: 'red'
        }
    ];

    const viewTabs = [
        { id: 'overview', label: 'Overview', icon: 'BarChart3' },
        { id: 'performance', label: 'Performance', icon: 'Target' },
        { id: 'optimization', label: 'Optimization', icon: 'Settings' },
        { id: 'composition', label: 'Team Composition', icon: 'Users' },
        { id: 'historical', label: 'Historical Data', icon: 'Calendar' }
    ];

    const breadcrumbItems = [
        { label: 'Dashboard', path: '/simulation-dashboard' },
        { label: 'Team Analytics', path: '/team-analytics' }
    ];

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <Breadcrumb items={breadcrumbItems} />

                    {/* Page Header */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-foreground mb-2">Team Analytics</h1>
                            <p className="text-muted-foreground">
                                Comprehensive performance insights and workflow analysis for AI agent teams
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mt-6 lg:mt-0">
                            <Select
                                options={projectOptions}
                                value={selectedProject}
                                onChange={setSelectedProject}
                                placeholder="Select Project"
                                className="w-full sm:w-48"
                            />
                            <Select
                                options={timeframeOptions}
                                value={selectedTimeframe}
                                onChange={setSelectedTimeframe}
                                placeholder="Select Timeframe"
                                className="w-full sm:w-40"
                            />
                            <Button variant="outline" iconName="Download" className="w-full sm:w-auto">
                                Export Report
                            </Button>
                        </div>
                    </div>

                    {/* View Navigation */}
                    <div className="flex space-x-1 bg-muted p-1 rounded-lg mb-8 overflow-x-auto">
                        {viewTabs?.map((tab) => (
                            <button
                                key={tab?.id}
                                onClick={() => setActiveView(tab?.id)}
                                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth whitespace-nowrap ${activeView === tab?.id
                                        ? 'bg-card text-foreground shadow-subtle'
                                        : 'text-muted-foreground hover:text-foreground'
                                    }`}
                            >
                                <Icon name={tab?.icon} size={16} />
                                <span>{tab?.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Overview Tab */}
                    {activeView === 'overview' && (
                        <div className="space-y-8">
                            {/* Key Metrics Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {metricsData?.map((metric, index) => (
                                    <PerformanceMetricsCard
                                        key={index}
                                        title={metric?.title}
                                        value={metric?.value}
                                        change={metric?.change}
                                        changeType={metric?.changeType}
                                        icon={metric?.icon}
                                        color={metric?.color}
                                    />
                                ))}
                            </div>

                            {/* Productivity Chart */}
                            <ProductivityChart
                                title="Team Productivity Trends (Last 6 Weeks)"
                                data={[]} // Add missing required prop
                            />

                            {/* Quick Insights */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                                    <h3 className="text-lg font-semibold text-foreground mb-4">Quick Insights</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-start space-x-3">
                                            <div className="p-2 bg-green-100 rounded-lg">
                                                <Icon name="TrendingUp" size={16} className="text-green-600" />
                                            </div>
                                            <div>
                                                <h4 className="font-medium text-foreground">Performance Improvement</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Team efficiency increased by 5.7% this month with improved collaboration
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start space-x-3">
                                            <div className="p-2 bg-blue-100 rounded-lg">
                                                <Icon name="Users" size={16} className="text-blue-600" />
                                            </div>
                                            <div>
                                                <h4 className="font-medium text-foreground">Team Synergy</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Cross-agent collaboration score reached 94%, highest this quarter
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start space-x-3">
                                            <div className="p-2 bg-orange-100 rounded-lg">
                                                <Icon name="AlertTriangle" size={16} className="text-orange-600" />
                                            </div>
                                            <div>
                                                <h4 className="font-medium text-foreground">Attention Needed</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Code review bottleneck detected - consider additional reviewer capacity
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                                    <h3 className="text-lg font-semibold text-foreground mb-4">Active Simulations</h3>
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                                <span className="font-medium text-foreground">E-commerce Web App</span>
                                            </div>
                                            <span className="text-sm text-green-600">Running</span>
                                        </div>

                                        <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                                <span className="font-medium text-foreground">Mobile Banking App</span>
                                            </div>
                                            <span className="text-sm text-blue-600">Testing Phase</span>
                                        </div>

                                        <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                                                <span className="font-medium text-foreground">Payment API Service</span>
                                            </div>
                                            <span className="text-sm text-gray-600">Completed</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Performance Tab */}
                    {activeView === 'performance' && (
                        <div className="space-y-8">
                            <AgentPerformanceTable />
                            <ProductivityChart title="Individual Agent Performance Comparison" data={[]} // Add missing required prop
                            />
                        </div>
                    )}

                    {/* Optimization Tab */}
                    {activeView === 'optimization' && (
                        <WorkflowOptimizationPanel />
                    )}

                    {/* Team Composition Tab */}
                    {activeView === 'composition' && (
                        <TeamCompositionAnalysis />
                    )}

                    {/* Historical Data Tab */}
                    {activeView === 'historical' && (
                        <HistoricalDataVisualization />
                    )}
                </div>
            </main>
        </div>
    );
};

export default TeamAnalytics;