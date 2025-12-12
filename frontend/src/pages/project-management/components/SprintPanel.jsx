import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';

const SprintPanel = ({ sprintData, velocityData, capacityData }) => {
    const burndownData = [
        { day: 'Day 1', planned: 100, actual: 100 },
        { day: 'Day 2', planned: 90, actual: 95 },
        { day: 'Day 3', planned: 80, actual: 85 },
        { day: 'Day 4', planned: 70, actual: 78 },
        { day: 'Day 5', planned: 60, actual: 65 },
        { day: 'Day 6', planned: 50, actual: 52 },
        { day: 'Day 7', planned: 40, actual: 38 },
        { day: 'Day 8', planned: 30, actual: 25 },
        { day: 'Day 9', planned: 20, actual: 15 },
        { day: 'Day 10', planned: 10, actual: 8 },
        { day: 'Day 11', planned: 0, actual: 2 }
    ];

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Sprint Analytics</h2>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Icon name="Calendar" size={16} />
                    <span>Sprint 12 - Dec 2024</span>
                </div>
            </div>
            {/* Sprint Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-blue-600 font-medium">Story Points</p>
                            <p className="text-2xl font-bold text-blue-900">{sprintData?.storyPoints}</p>
                        </div>
                        <Icon name="Target" size={24} className="text-blue-600" />
                    </div>
                    <p className="text-xs text-blue-700 mt-1">+12% from last sprint</p>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-green-600 font-medium">Velocity</p>
                            <p className="text-2xl font-bold text-green-900">{sprintData?.velocity}</p>
                        </div>
                        <Icon name="TrendingUp" size={24} className="text-green-600" />
                    </div>
                    <p className="text-xs text-green-700 mt-1">Above target</p>
                </div>

                <div className="bg-yellow-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-yellow-600 font-medium">Completion</p>
                            <p className="text-2xl font-bold text-yellow-900">{sprintData?.completion}%</p>
                        </div>
                        <Icon name="CheckCircle" size={24} className="text-yellow-600" />
                    </div>
                    <p className="text-xs text-yellow-700 mt-1">2 days remaining</p>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-purple-600 font-medium">Blockers</p>
                            <p className="text-2xl font-bold text-purple-900">{sprintData?.blockers}</p>
                        </div>
                        <Icon name="AlertTriangle" size={24} className="text-purple-600" />
                    </div>
                    <p className="text-xs text-purple-700 mt-1">Needs attention</p>
                </div>
            </div>
            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Burndown Chart */}
                <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Sprint Burndown</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={burndownData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="day" />
                                <YAxis />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="planned"
                                    stroke="#6B7280"
                                    strokeDasharray="5 5"
                                    name="Planned"
                                />
                                <Line
                                    type="monotone"
                                    dataKey="actual"
                                    stroke="#3B82F6"
                                    strokeWidth={2}
                                    name="Actual"
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Capacity Allocation */}
                <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Agent Capacity</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={capacityData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="agent" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="allocated" fill="#3B82F6" name="Allocated" />
                                <Bar dataKey="available" fill="#E5E7EB" name="Available" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
            {/* Team Performance */}
            <div className="mt-6 bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Team Performance</h3>
                <div className="space-y-3">
                    {velocityData?.map((agent, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                            <div className="flex items-center space-x-3">
                                <img
                                    src={agent?.avatar}
                                    alt={agent?.name}
                                    className="w-8 h-8 rounded-full"
                                />
                                <div>
                                    <p className="font-medium text-gray-900">{agent?.name}</p>
                                    <p className="text-sm text-gray-600">{agent?.role}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="text-right">
                                    <p className="text-sm font-medium text-gray-900">{agent?.tasksCompleted} tasks</p>
                                    <p className="text-xs text-gray-600">{agent?.efficiency}% efficiency</p>
                                </div>
                                <div className="w-16 bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-green-600 h-2 rounded-full"
                                        style={{ width: `${agent?.efficiency}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SprintPanel;