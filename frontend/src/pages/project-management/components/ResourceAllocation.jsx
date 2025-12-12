import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';

const ResourceAllocation = ({ allocationData, workloadData }) => {
    const agentTypes = [
        { name: 'Frontend Developer', value: 25, color: '#3B82F6', capacity: 40, allocated: 35 },
        { name: 'Backend Developer', value: 30, color: '#10B981', capacity: 40, allocated: 38 },
        { name: 'DevOps Engineer', value: 15, color: '#F59E0B', capacity: 40, allocated: 25 },
        { name: 'QA Tester', value: 20, color: '#8B5CF6', capacity: 40, allocated: 32 },
        { name: 'Project Manager', value: 10, color: '#EF4444', capacity: 40, allocated: 15 }
    ];

    const weeklyWorkload = [
        { week: 'Week 1', frontend: 35, backend: 38, devops: 25, qa: 32, pm: 15 },
        { week: 'Week 2', frontend: 40, backend: 35, devops: 30, qa: 28, pm: 20 },
        { week: 'Week 3', frontend: 32, backend: 40, devops: 35, qa: 35, pm: 18 },
        { week: 'Week 4', frontend: 38, backend: 32, devops: 28, qa: 30, pm: 22 }
    ];

    const getUtilizationColor = (percentage) => {
        if (percentage >= 90) return 'text-red-600 bg-red-50';
        if (percentage >= 75) return 'text-yellow-600 bg-yellow-50';
        return 'text-green-600 bg-green-50';
    };

    const getUtilizationStatus = (percentage) => {
        if (percentage >= 90) return 'Overloaded';
        if (percentage >= 75) return 'High Load';
        return 'Optimal';
    };

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Resource Allocation</h2>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Icon name="Users" size={16} />
                    <span>5 Active Agents</span>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Allocation Pie Chart */}
                <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Current Allocation</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={agentTypes}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {agentTypes?.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry?.color} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(value) => [`${value}%`, 'Allocation']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                        {agentTypes?.map((agent, index) => (
                            <div key={index} className="flex items-center space-x-2">
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: agent?.color }}
                                ></div>
                                <span className="text-xs text-gray-600">{agent?.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Weekly Workload Trend */}
                <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Weekly Workload Trend</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyWorkload}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="week" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="frontend" stackId="a" fill="#3B82F6" />
                                <Bar dataKey="backend" stackId="a" fill="#10B981" />
                                <Bar dataKey="devops" stackId="a" fill="#F59E0B" />
                                <Bar dataKey="qa" stackId="a" fill="#8B5CF6" />
                                <Bar dataKey="pm" stackId="a" fill="#EF4444" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
            {/* Agent Utilization Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {agentTypes?.map((agent, index) => {
                    const utilization = Math.round((agent?.allocated / agent?.capacity) * 100);
                    return (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="font-medium text-gray-900">{agent?.name}</h4>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getUtilizationColor(utilization)}`}>
                                    {getUtilizationStatus(utilization)}
                                </span>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Allocated:</span>
                                    <span className="font-medium">{agent?.allocated}h</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Capacity:</span>
                                    <span className="font-medium">{agent?.capacity}h</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Utilization:</span>
                                    <span className="font-medium">{utilization}%</span>
                                </div>
                            </div>
                            <div className="mt-3">
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="h-2 rounded-full transition-all duration-300"
                                        style={{
                                            width: `${utilization}%`,
                                            backgroundColor: utilization >= 90 ? '#EF4444' : utilization >= 75 ? '#F59E0B' : '#10B981'
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            {/* Bottleneck Analysis */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                    <Icon name="AlertTriangle" size={20} className="text-yellow-600" />
                    <h3 className="font-medium text-yellow-900">Potential Bottlenecks</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-900">Backend Development</span>
                            <span className="text-sm text-red-600 font-medium">95% Utilized</span>
                        </div>
                        <p className="text-xs text-gray-600">
                            High demand for API development may cause delays in frontend integration.
                        </p>
                    </div>

                    <div className="bg-white rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-900">QA Testing</span>
                            <span className="text-sm text-yellow-600 font-medium">80% Utilized</span>
                        </div>
                        <p className="text-xs text-gray-600">
                            Testing capacity approaching limit as development velocity increases.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResourceAllocation;