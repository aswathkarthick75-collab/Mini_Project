import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HistoricalDataVisualization = () => {
    const [dateRange, setDateRange] = useState('30d');
    const [selectedMetric, setSelectedMetric] = useState('productivity');

    const historicalData = [
        { date: '2025-08-01', productivity: 78, quality: 85, collaboration: 82, delivery: 76 },
        { date: '2025-08-08', productivity: 82, quality: 87, collaboration: 85, delivery: 79 },
        { date: '2025-08-15', productivity: 85, quality: 89, collaboration: 88, delivery: 82 },
        { date: '2025-08-22', productivity: 88, quality: 91, collaboration: 90, delivery: 85 },
        { date: '2025-08-29', productivity: 91, quality: 93, collaboration: 92, delivery: 88 },
        { date: '2025-09-05', productivity: 94, quality: 95, collaboration: 94, delivery: 91 }
    ];

    const performanceEvolution = [
        { month: 'Jan', efficiency: 75, bugs: 45, deployments: 12, satisfaction: 78 },
        { month: 'Feb', efficiency: 78, bugs: 38, deployments: 15, satisfaction: 82 },
        { month: 'Mar', efficiency: 82, bugs: 32, deployments: 18, satisfaction: 85 },
        { month: 'Apr', efficiency: 85, bugs: 28, deployments: 22, satisfaction: 88 },
        { month: 'May', efficiency: 88, bugs: 25, deployments: 25, satisfaction: 91 },
        { month: 'Jun', efficiency: 91, bugs: 22, deployments: 28, satisfaction: 93 },
        { month: 'Jul', efficiency: 93, bugs: 18, deployments: 32, satisfaction: 95 },
        { month: 'Aug', efficiency: 95, bugs: 15, deployments: 35, satisfaction: 97 },
        { month: 'Sep', efficiency: 94, bugs: 12, deployments: 38, satisfaction: 96 }
    ];

    const milestones = [
        {
            id: 1,
            date: '2025-08-15',
            title: 'AI Code Review Integration',
            description: 'Implemented automated code review system',
            impact: '+15% review efficiency',
            type: 'improvement'
        },
        {
            id: 2,
            date: '2025-08-28',
            title: 'Team Expansion',
            description: 'Added 2 new senior developers to the team',
            impact: '+25% development capacity',
            type: 'expansion'
        },
        {
            id: 3,
            date: '2025-09-03',
            title: 'CI/CD Pipeline Optimization',
            description: 'Reduced deployment time by 40%',
            impact: '+30% deployment frequency',
            type: 'optimization'
        }
    ];

    const patterns = [
        {
            id: 1,
            pattern: 'Monday Morning Productivity Dip',
            description: 'Team productivity consistently drops by 12% on Monday mornings',
            frequency: '85% of weeks',
            recommendation: 'Consider lighter workload or team sync meetings on Monday mornings'
        },
        {
            id: 2,
            pattern: 'Sprint End Quality Rush',
            description: 'Code quality metrics decrease by 8% in the last 2 days of each sprint',
            frequency: '92% of sprints',
            recommendation: 'Implement buffer time or extend sprint duration by 1 day'
        },
        {
            id: 3,
            pattern: 'Cross-Team Collaboration Peak',
            description: 'Highest collaboration scores occur during mid-sprint planning sessions',
            frequency: '78% of sprints',
            recommendation: 'Schedule more mid-sprint alignment meetings'
        }
    ];

    const getMetricColor = (metric) => {
        const colors = {
            productivity: '#1E40AF',
            quality: '#059669',
            collaboration: '#6366F1',
            delivery: '#D97706'
        };
        return colors?.[metric] || colors?.productivity;
    };

    const getMilestoneIcon = (type) => {
        const icons = {
            improvement: 'TrendingUp',
            expansion: 'Users',
            optimization: 'Settings'
        };
        return icons?.[type] || 'Star';
    };

    const getMilestoneColor = (type) => {
        const colors = {
            improvement: 'bg-green-100 text-green-800',
            expansion: 'bg-blue-100 text-blue-800',
            optimization: 'bg-purple-100 text-purple-800'
        };
        return colors?.[type] || colors?.improvement;
    };

    return (
        <div className="space-y-6">
            {/* Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-4">
                    <div className="flex space-x-1 bg-muted p-1 rounded-lg">
                        {[
                            { id: '7d', label: '7 Days' },
                            { id: '30d', label: '30 Days' },
                            { id: '90d', label: '90 Days' },
                            { id: '1y', label: '1 Year' }
                        ]?.map((range) => (
                            <button
                                key={range?.id}
                                onClick={() => setDateRange(range?.id)}
                                className={`px-3 py-1 rounded-md text-sm font-medium transition-smooth ${dateRange === range?.id
                                        ? 'bg-card text-foreground shadow-subtle'
                                        : 'text-muted-foreground hover:text-foreground'
                                    }`}
                            >
                                {range?.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" iconName="Download">
                        Export Data
                    </Button>
                    <Button variant="outline" size="sm" iconName="Share">
                        Share Report
                    </Button>
                </div>
            </div>
            {/* Performance Trends */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-foreground">Performance Trends</h3>
                    <div className="flex space-x-1 bg-muted p-1 rounded-lg">
                        {[
                            { id: 'productivity', label: 'Productivity' },
                            { id: 'quality', label: 'Quality' },
                            { id: 'collaboration', label: 'Collaboration' },
                            { id: 'delivery', label: 'Delivery' }
                        ]?.map((metric) => (
                            <button
                                key={metric?.id}
                                onClick={() => setSelectedMetric(metric?.id)}
                                className={`px-3 py-1 rounded-md text-sm font-medium transition-smooth ${selectedMetric === metric?.id
                                        ? 'bg-card text-foreground shadow-subtle'
                                        : 'text-muted-foreground hover:text-foreground'
                                    }`}
                            >
                                {metric?.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={historicalData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                            <XAxis
                                dataKey="date"
                                stroke="#6B7280"
                                fontSize={12}
                                tickFormatter={(value) => new Date(value)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            />
                            <YAxis stroke="#6B7280" fontSize={12} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid #E5E7EB',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                                }}
                                labelFormatter={(value) => new Date(value)?.toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            />
                            <Area
                                type="monotone"
                                dataKey={selectedMetric}
                                stroke={getMetricColor(selectedMetric)}
                                fill={getMetricColor(selectedMetric)}
                                fillOpacity={0.1}
                                strokeWidth={2}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
            {/* Performance Evolution */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                <h3 className="text-lg font-semibold text-foreground mb-4">9-Month Performance Evolution</h3>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={performanceEvolution}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                            <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                            <YAxis stroke="#6B7280" fontSize={12} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid #E5E7EB',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                                }}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="efficiency" stroke="#1E40AF" strokeWidth={2} name="Team Efficiency %" />
                            <Line type="monotone" dataKey="bugs" stroke="#DC2626" strokeWidth={2} name="Bug Count" />
                            <Line type="monotone" dataKey="deployments" stroke="#059669" strokeWidth={2} name="Deployments" />
                            <Line type="monotone" dataKey="satisfaction" stroke="#6366F1" strokeWidth={2} name="Satisfaction %" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
            {/* Key Milestones */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                <h3 className="text-lg font-semibold text-foreground mb-4">Key Milestones & Events</h3>
                <div className="space-y-4">
                    {milestones?.map((milestone) => (
                        <div key={milestone?.id} className="flex items-start space-x-4 p-4 border border-border rounded-lg">
                            <div className={`p-2 rounded-lg ${getMilestoneColor(milestone?.type)}`}>
                                <Icon name={getMilestoneIcon(milestone?.type)} size={20} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-medium text-foreground">{milestone?.title}</h4>
                                    <span className="text-sm text-muted-foreground">
                                        {new Date(milestone.date)?.toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric'
                                        })}
                                    </span>
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">{milestone?.description}</p>
                                <div className="text-sm font-medium text-green-600">{milestone?.impact}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Workflow Patterns */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                <h3 className="text-lg font-semibold text-foreground mb-4">Identified Patterns</h3>
                <div className="space-y-4">
                    {patterns?.map((pattern) => (
                        <div key={pattern?.id} className="border border-border rounded-lg p-4">
                            <div className="flex items-start justify-between mb-3">
                                <h4 className="font-medium text-foreground">{pattern?.pattern}</h4>
                                <span className="text-sm font-medium text-blue-600">{pattern?.frequency}</span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{pattern?.description}</p>
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                                <div className="flex items-start space-x-2">
                                    <Icon name="Lightbulb" size={16} className="text-blue-600 mt-0.5" />
                                    <p className="text-sm text-blue-800">{pattern?.recommendation}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HistoricalDataVisualization;