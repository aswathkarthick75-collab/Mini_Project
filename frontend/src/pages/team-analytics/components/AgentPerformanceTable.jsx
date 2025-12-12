import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const AgentPerformanceTable = () => {
    const [sortBy, setSortBy] = useState('efficiency');
    const [sortOrder, setSortOrder] = useState('desc');

    const agentData = [
        {
            id: 1,
            name: "Alex Chen",
            role: "Senior Developer",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
            efficiency: 94,
            tasksCompleted: 127,
            codeQuality: 92,
            collaborationScore: 88,
            status: "active"
        },
        {
            id: 2,
            name: "Sarah Johnson",
            role: "Code Reviewer",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
            efficiency: 96,
            tasksCompleted: 89,
            codeQuality: 98,
            collaborationScore: 95,
            status: "active"
        },
        {
            id: 3,
            name: "Mike Rodriguez",
            role: "DevOps Engineer",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
            efficiency: 91,
            tasksCompleted: 76,
            codeQuality: 89,
            collaborationScore: 92,
            status: "active"
        },
        {
            id: 4,
            name: "Emily Davis",
            role: "Project Manager",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
            efficiency: 93,
            tasksCompleted: 45,
            codeQuality: 85,
            collaborationScore: 97,
            status: "active"
        },
        {
            id: 5,
            name: "David Kim",
            role: "QA Tester",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
            efficiency: 89,
            tasksCompleted: 112,
            codeQuality: 94,
            collaborationScore: 86,
            status: "idle"
        }
    ];

    const handleSort = (column) => {
        if (sortBy === column) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(column);
            setSortOrder('desc');
        }
    };

    const sortedData = [...agentData]?.sort((a, b) => {
        const aVal = a?.[sortBy];
        const bVal = b?.[sortBy];

        if (sortOrder === 'asc') {
            return aVal > bVal ? 1 : -1;
        }
        return aVal < bVal ? 1 : -1;
    });

    const getStatusColor = (status) => {
        return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
    };

    const getEfficiencyColor = (score) => {
        if (score >= 95) return 'text-green-600';
        if (score >= 90) return 'text-blue-600';
        if (score >= 85) return 'text-orange-600';
        return 'text-red-600';
    };

    return (
        <div className="bg-card border border-border rounded-lg shadow-subtle overflow-hidden">
            <div className="px-6 py-4 border-b border-border">
                <h3 className="text-lg font-semibold text-foreground">Agent Performance Overview</h3>
                <p className="text-sm text-muted-foreground mt-1">Individual performance metrics and collaboration scores</p>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-muted/50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                Agent
                            </th>
                            <th
                                className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-smooth"
                                onClick={() => handleSort('efficiency')}
                            >
                                <div className="flex items-center space-x-1">
                                    <span>Efficiency</span>
                                    <Icon name="ArrowUpDown" size={14} />
                                </div>
                            </th>
                            <th
                                className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-smooth"
                                onClick={() => handleSort('tasksCompleted')}
                            >
                                <div className="flex items-center space-x-1">
                                    <span>Tasks</span>
                                    <Icon name="ArrowUpDown" size={14} />
                                </div>
                            </th>
                            <th
                                className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-smooth"
                                onClick={() => handleSort('codeQuality')}
                            >
                                <div className="flex items-center space-x-1">
                                    <span>Quality</span>
                                    <Icon name="ArrowUpDown" size={14} />
                                </div>
                            </th>
                            <th
                                className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-smooth"
                                onClick={() => handleSort('collaborationScore')}
                            >
                                <div className="flex items-center space-x-1">
                                    <span>Collaboration</span>
                                    <Icon name="ArrowUpDown" size={14} />
                                </div>
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                Status
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-card divide-y divide-border">
                        {sortedData?.map((agent) => (
                            <tr key={agent?.id} className="hover:bg-muted/30 transition-smooth">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
                                            <img
                                                src={agent?.avatar}
                                                alt={agent?.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-foreground">{agent?.name}</div>
                                            <div className="text-sm text-muted-foreground">{agent?.role}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center space-x-2">
                                        <span className={`text-sm font-medium ${getEfficiencyColor(agent?.efficiency)}`}>
                                            {agent?.efficiency}%
                                        </span>
                                        <div className="w-16 bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-primary h-2 rounded-full transition-all duration-300"
                                                style={{ width: `${agent?.efficiency}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                                    {agent?.tasksCompleted}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                                    {agent?.codeQuality}%
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                                    {agent?.collaborationScore}%
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(agent?.status)}`}>
                                        {agent?.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AgentPerformanceTable;