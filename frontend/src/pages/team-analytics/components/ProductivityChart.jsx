import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ProductivityChart = ({ data, title }) => {
    const chartData = [
        { name: 'Week 1', developer: 85, reviewer: 92, devops: 78, pm: 88, qa: 90 },
        { name: 'Week 2', developer: 88, reviewer: 89, devops: 82, pm: 91, qa: 87 },
        { name: 'Week 3', developer: 92, reviewer: 94, devops: 85, pm: 89, qa: 93 },
        { name: 'Week 4', developer: 89, reviewer: 91, devops: 88, pm: 92, qa: 89 },
        { name: 'Week 5', developer: 94, reviewer: 96, devops: 91, pm: 94, qa: 95 },
        { name: 'Week 6', developer: 91, reviewer: 93, devops: 89, pm: 90, qa: 92 }
    ];

    return (
        <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
            <h3 className="text-lg font-semibold text-foreground mb-4">{title}</h3>
            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis
                            dataKey="name"
                            stroke="#6B7280"
                            fontSize={12}
                        />
                        <YAxis
                            stroke="#6B7280"
                            fontSize={12}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#FFFFFF',
                                border: '1px solid #E5E7EB',
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                            }}
                        />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey="developer"
                            stroke="#1E40AF"
                            strokeWidth={2}
                            name="Developer"
                        />
                        <Line
                            type="monotone"
                            dataKey="reviewer"
                            stroke="#059669"
                            strokeWidth={2}
                            name="Code Reviewer"
                        />
                        <Line
                            type="monotone"
                            dataKey="devops"
                            stroke="#D97706"
                            strokeWidth={2}
                            name="DevOps Engineer"
                        />
                        <Line
                            type="monotone"
                            dataKey="pm"
                            stroke="#6366F1"
                            strokeWidth={2}
                            name="Project Manager"
                        />
                        <Line
                            type="monotone"
                            dataKey="qa"
                            stroke="#DC2626"
                            strokeWidth={2}
                            name="QA Tester"
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ProductivityChart;