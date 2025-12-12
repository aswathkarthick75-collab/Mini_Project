import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const PerformanceMetrics = () => {
    const [selectedMetric, setSelectedMetric] = useState('overview');

    // Mock performance data
    const codeGenerationData = [
        { time: '09:00', linesOfCode: 120, commits: 3 },
        { time: '10:00', linesOfCode: 180, commits: 5 },
        { time: '11:00', linesOfCode: 240, commits: 7 },
        { time: '12:00', linesOfCode: 160, commits: 4 },
        { time: '13:00', linesOfCode: 200, commits: 6 },
        { time: '14:00', linesOfCode: 280, commits: 8 },
        { time: '15:00', linesOfCode: 220, commits: 5 },
        { time: '16:00', linesOfCode: 190, commits: 4 }
    ];

    const reviewCompletionData = [
        { agent: 'Alex', completed: 12, pending: 3 },
        { agent: 'Sarah', completed: 8, pending: 2 },
        { agent: 'Mike', completed: 15, pending: 1 },
        { agent: 'Emma', completed: 6, pending: 4 },
        { agent: 'David', completed: 10, pending: 2 },
        { agent: 'Lisa', completed: 4, pending: 1 }
    ];

    const deploymentSuccessData = [
        { name: 'Successful', value: 87, color: '#10B981' },
        { name: 'Failed', value: 8, color: '#DC2626' },
        { name: 'Pending', value: 5, color: '#D97706' }
    ];

    const overviewMetrics = [
        {
            title: 'Code Generation Rate',
            value: '1,847',
            unit: 'lines/hour',
            change: '+12%',
            trend: 'up',
            icon: 'Code'
        },
        {
            title: 'Review Completion Time',
            value: '2.3',
            unit: 'hours avg',
            change: '-8%',
            trend: 'down',
            icon: 'GitPullRequest'
        },
        {
            title: 'Deployment Success Rate',
            value: '94.2%',
            unit: 'success rate',
            change: '+3%',
            trend: 'up',
            icon: 'Rocket'
        },
        {
            title: 'Bug Detection Rate',
            value: '97.8%',
            unit: 'accuracy',
            change: '+1.2%',
            trend: 'up',
            icon: 'Bug'
        }
    ];

    const metricTabs = [
        { id: 'overview', label: 'Overview', icon: 'BarChart3' },
        { id: 'code', label: 'Code Generation', icon: 'Code' },
        { id: 'reviews', label: 'Code Reviews', icon: 'GitPullRequest' },
        { id: 'deployments', label: 'Deployments', icon: 'Rocket' }
    ];

    const renderOverview = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {overviewMetrics?.map((metric, index) => (
                <div key={index} className="bg-card rounded-lg border border-border p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className={`p-2 rounded-lg bg-primary/10`}>
                            <Icon name={metric?.icon} size={20} className="text-primary" />
                        </div>
                        <div className={`flex items-center space-x-1 text-xs font-medium ${metric?.trend === 'up' ? 'text-success' : 'text-error'
                            }`}>
                            <Icon name={metric?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} size={12} />
                            <span>{metric?.change}</span>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <h4 className="text-sm font-medium text-muted-foreground">{metric?.title}</h4>
                        <div className="flex items-baseline space-x-2">
                            <span className="text-2xl font-bold text-foreground">{metric?.value}</span>
                            <span className="text-sm text-muted-foreground">{metric?.unit}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );

    const renderCodeGeneration = () => (
        <div className="space-y-6">
            <div className="bg-card rounded-lg border border-border p-6">
                <h4 className="text-lg font-semibold text-foreground mb-4">Code Generation Trends</h4>
                <div className="w-full h-80" aria-label="Code Generation Line Chart">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={codeGenerationData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                            <XAxis dataKey="time" stroke="#6B7280" />
                            <YAxis stroke="#6B7280" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid #E5E7EB',
                                    borderRadius: '8px'
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="linesOfCode"
                                stroke="#1E40AF"
                                strokeWidth={2}
                                name="Lines of Code"
                            />
                            <Line
                                type="monotone"
                                dataKey="commits"
                                stroke="#10B981"
                                strokeWidth={2}
                                name="Commits"
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );

    const renderReviews = () => (
        <div className="space-y-6">
            <div className="bg-card rounded-lg border border-border p-6">
                <h4 className="text-lg font-semibold text-foreground mb-4">Code Review Status by Agent</h4>
                <div className="w-full h-80" aria-label="Code Review Bar Chart">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={reviewCompletionData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                            <XAxis dataKey="agent" stroke="#6B7280" />
                            <YAxis stroke="#6B7280" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid #E5E7EB',
                                    borderRadius: '8px'
                                }}
                            />
                            <Bar dataKey="completed" fill="#10B981" name="Completed" />
                            <Bar dataKey="pending" fill="#D97706" name="Pending" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );

    const renderDeployments = () => (
        <div className="space-y-6">
            <div className="bg-card rounded-lg border border-border p-6">
                <h4 className="text-lg font-semibold text-foreground mb-4">Deployment Success Rate</h4>
                <div className="flex items-center justify-center">
                    <div className="w-80 h-80" aria-label="Deployment Success Pie Chart">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={deploymentSuccessData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={120}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {deploymentSuccessData?.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry?.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#FFFFFF',
                                        border: '1px solid #E5E7EB',
                                        borderRadius: '8px'
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="flex justify-center space-x-6 mt-4">
                    {deploymentSuccessData?.map((item, index) => (
                        <div key={index} className="flex items-center space-x-2">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: item?.color }}
                            ></div>
                            <span className="text-sm text-foreground">{item?.name}: {item?.value}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderContent = () => {
        switch (selectedMetric) {
            case 'code':
                return renderCodeGeneration();
            case 'reviews':
                return renderReviews();
            case 'deployments':
                return renderDeployments();
            default:
                return renderOverview();
        }
    };

    return (
        <div className="bg-card rounded-lg border border-border shadow-subtle">
            <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                        <Icon name="TrendingUp" size={20} className="text-primary" />
                        <h3 className="text-lg font-semibold text-foreground">Performance Metrics</h3>
                    </div>
                    <div className="text-sm text-muted-foreground">
                        Last updated: 2 minutes ago
                    </div>
                </div>

                {/* Metric Tabs */}
                <div className="flex flex-wrap gap-2">
                    {metricTabs?.map((tab) => (
                        <button
                            key={tab?.id}
                            onClick={() => setSelectedMetric(tab?.id)}
                            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${selectedMetric === tab?.id
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
                                }`}
                        >
                            <Icon name={tab?.icon} size={16} />
                            <span>{tab?.label}</span>
                        </button>
                    ))}
                </div>
            </div>
            <div className="p-6">
                {renderContent()}
            </div>
        </div>
    );
};

export default PerformanceMetrics;