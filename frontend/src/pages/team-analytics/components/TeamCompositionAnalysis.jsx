import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TeamCompositionAnalysis = () => {
    const [activeTab, setActiveTab] = useState('current');

    const currentComposition = [
        { name: 'Senior Developer', value: 2, color: '#1E40AF' },
        { name: 'Code Reviewer', value: 1, color: '#059669' },
        { name: 'DevOps Engineer', value: 1, color: '#D97706' },
        { name: 'Project Manager', value: 1, color: '#6366F1' },
        { name: 'QA Tester', value: 1, color: '#DC2626' }
    ];

    const skillGaps = [
        {
            skill: 'Frontend Development',
            current: 85,
            required: 95,
            gap: -10,
            priority: 'high'
        },
        {
            skill: 'Backend Development',
            current: 92,
            required: 90,
            gap: 2,
            priority: 'low'
        },
        {
            skill: 'DevOps & Infrastructure',
            current: 88,
            required: 92,
            gap: -4,
            priority: 'medium'
        },
        {
            skill: 'Testing & QA',
            current: 90,
            required: 88,
            gap: 2,
            priority: 'low'
        },
        {
            skill: 'Security',
            current: 75,
            required: 85,
            gap: -10,
            priority: 'high'
        },
        {
            skill: 'Mobile Development',
            current: 60,
            required: 80,
            gap: -20,
            priority: 'high'
        }
    ];

    const optimalConfigurations = [
        {
            id: 1,
            name: 'Web Application Project',
            description: 'Optimal for full-stack web development with modern frameworks',
            composition: {
                'Frontend Dev': 2,
                'Backend Dev': 2,
                'DevOps': 1,
                'QA': 1,
                'PM': 1
            },
            efficiency: 94,
            estimatedDelivery: '6-8 weeks'
        },
        {
            id: 2,
            name: 'Mobile App Project',
            description: 'Optimized for cross-platform mobile application development',
            composition: {
                'Mobile Dev': 3,
                'Backend Dev': 1,
                'DevOps': 1,
                'QA': 2,
                'PM': 1
            },
            efficiency: 89,
            estimatedDelivery: '8-10 weeks'
        },
        {
            id: 3,
            name: 'Enterprise Integration',
            description: 'Best suited for complex enterprise system integrations',
            composition: {
                'Senior Dev': 2,
                'Integration Specialist': 2,
                'DevOps': 2,
                'QA': 1,
                'PM': 1
            },
            efficiency: 91,
            estimatedDelivery: '10-12 weeks'
        }
    ];

    const capacityData = [
        { name: 'Mon', current: 85, optimal: 90 },
        { name: 'Tue', current: 92, optimal: 90 },
        { name: 'Wed', current: 88, optimal: 90 },
        { name: 'Thu', current: 95, optimal: 90 },
        { name: 'Fri', current: 78, optimal: 90 },
        { name: 'Sat', current: 45, optimal: 50 },
        { name: 'Sun', current: 20, optimal: 30 }
    ];

    const getGapColor = (gap, priority) => {
        if (priority === 'high') return gap < 0 ? 'text-red-600' : 'text-green-600';
        if (priority === 'medium') return gap < 0 ? 'text-orange-600' : 'text-blue-600';
        return gap < 0 ? 'text-gray-600' : 'text-green-600';
    };

    const getPriorityBadge = (priority) => {
        const colors = {
            high: 'bg-red-100 text-red-800',
            medium: 'bg-orange-100 text-orange-800',
            low: 'bg-green-100 text-green-800'
        };
        return colors?.[priority] || colors?.medium;
    };

    return (
        <div className="space-y-6">
            {/* Tab Navigation */}
            <div className="flex space-x-1 bg-muted p-1 rounded-lg">
                {[
                    { id: 'current', label: 'Current Team', icon: 'Users' },
                    { id: 'skills', label: 'Skill Analysis', icon: 'Target' },
                    { id: 'optimal', label: 'Optimal Configs', icon: 'Settings' },
                    { id: 'capacity', label: 'Capacity Planning', icon: 'Calendar' }
                ]?.map((tab) => (
                    <button
                        key={tab?.id}
                        onClick={() => setActiveTab(tab?.id)}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${activeTab === tab?.id
                                ? 'bg-card text-foreground shadow-subtle'
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        <Icon name={tab?.icon} size={16} />
                        <span>{tab?.label}</span>
                    </button>
                ))}
            </div>
            {/* Current Team Composition */}
            {activeTab === 'current' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                        <h3 className="text-lg font-semibold text-foreground mb-4">Team Composition</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={currentComposition}
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={80}
                                        dataKey="value"
                                        label={({ name, value }) => `${name}: ${value}`}
                                    >
                                        {currentComposition?.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry?.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                        <h3 className="text-lg font-semibold text-foreground mb-4">Team Statistics</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Total Team Members</span>
                                <span className="font-semibold text-foreground">6</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Average Experience</span>
                                <span className="font-semibold text-foreground">4.2 years</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Team Efficiency</span>
                                <span className="font-semibold text-green-600">92%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Collaboration Score</span>
                                <span className="font-semibold text-blue-600">89%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Workload Balance</span>
                                <span className="font-semibold text-orange-600">85%</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Skill Gap Analysis */}
            {activeTab === 'skills' && (
                <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-foreground">Skill Gap Analysis</h3>
                        <Button variant="outline" size="sm" iconName="Download">
                            Export Report
                        </Button>
                    </div>

                    <div className="space-y-4">
                        {skillGaps?.map((skill, index) => (
                            <div key={index} className="border border-border rounded-lg p-4">
                                <div className="flex items-center justify-between mb-3">
                                    <h4 className="font-medium text-foreground">{skill?.skill}</h4>
                                    <div className="flex items-center space-x-2">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityBadge(skill?.priority)}`}>
                                            {skill?.priority}
                                        </span>
                                        <span className={`text-sm font-medium ${getGapColor(skill?.gap, skill?.priority)}`}>
                                            {skill?.gap > 0 ? '+' : ''}{skill?.gap}%
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Current Level</span>
                                        <span className="text-foreground">{skill?.current}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${skill?.current}%` }}
                                        ></div>
                                    </div>

                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Required Level</span>
                                        <span className="text-foreground">{skill?.required}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-green-600 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${skill?.required}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            {/* Optimal Configurations */}
            {activeTab === 'optimal' && (
                <div className="space-y-4">
                    {optimalConfigurations?.map((config) => (
                        <div key={config?.id} className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground">{config?.name}</h3>
                                    <p className="text-sm text-muted-foreground mt-1">{config?.description}</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm text-muted-foreground">Efficiency</div>
                                    <div className="text-lg font-semibold text-green-600">{config?.efficiency}%</div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-medium text-foreground mb-3">Team Composition</h4>
                                    <div className="space-y-2">
                                        {Object.entries(config?.composition)?.map(([role, count]) => (
                                            <div key={role} className="flex justify-between items-center">
                                                <span className="text-sm text-muted-foreground">{role}</span>
                                                <span className="text-sm font-medium text-foreground">{count}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-medium text-foreground mb-3">Project Metrics</h4>
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-muted-foreground">Estimated Delivery</span>
                                            <span className="text-sm font-medium text-foreground">{config?.estimatedDelivery}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-muted-foreground">Team Size</span>
                                            <span className="text-sm font-medium text-foreground">
                                                {Object.values(config?.composition)?.reduce((a, b) => a + b, 0)} members
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {/* Capacity Planning */}
            {activeTab === 'capacity' && (
                <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Weekly Capacity Analysis</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={capacityData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                                <XAxis dataKey="name" stroke="#6B7280" fontSize={12} />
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
                                <Bar dataKey="current" fill="#1E40AF" name="Current Utilization" />
                                <Bar dataKey="optimal" fill="#059669" name="Optimal Capacity" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TeamCompositionAnalysis;