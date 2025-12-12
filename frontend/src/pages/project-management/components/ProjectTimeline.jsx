import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectTimeline = ({ milestones, deliverables }) => {
    const [selectedView, setSelectedView] = useState('timeline');

    const timelineData = [
        {
            id: 1,
            title: 'Project Kickoff',
            date: '2024-12-01',
            status: 'completed',
            type: 'milestone',
            description: 'Initial project setup and team assignment',
            assignedAgent: 'Project Manager AI',
            dependencies: []
        },
        {
            id: 2,
            title: 'Requirements Analysis',
            date: '2024-12-05',
            status: 'completed',
            type: 'deliverable',
            description: 'Complete functional and technical requirements document',
            assignedAgent: 'Business Analyst AI',
            dependencies: [1]
        },
        {
            id: 3,
            title: 'System Architecture Design',
            date: '2024-12-10',
            status: 'in-progress',
            type: 'deliverable',
            description: 'High-level system design and technology stack selection',
            assignedAgent: 'Solution Architect AI',
            dependencies: [2]
        },
        {
            id: 4,
            title: 'Database Schema Design',
            date: '2024-12-12',
            status: 'pending',
            type: 'deliverable',
            description: 'Complete database design with relationships and constraints',
            assignedAgent: 'Database Developer AI',
            dependencies: [3]
        },
        {
            id: 5,
            title: 'API Development Phase 1',
            date: '2024-12-18',
            status: 'pending',
            type: 'milestone',
            description: 'Core API endpoints for user management and authentication',
            assignedAgent: 'Backend Developer AI',
            dependencies: [4]
        },
        {
            id: 6,
            title: 'Frontend Components Library',
            date: '2024-12-20',
            status: 'pending',
            type: 'deliverable',
            description: 'Reusable UI components and design system implementation',
            assignedAgent: 'Frontend Developer AI',
            dependencies: [3]
        },
        {
            id: 7,
            title: 'Integration Testing',
            date: '2024-12-25',
            status: 'pending',
            type: 'milestone',
            description: 'End-to-end testing of integrated system components',
            assignedAgent: 'QA Tester AI',
            dependencies: [5, 6]
        },
        {
            id: 8,
            title: 'Production Deployment',
            date: '2024-12-30',
            status: 'pending',
            type: 'milestone',
            description: 'Final deployment to production environment',
            assignedAgent: 'DevOps Engineer AI',
            dependencies: [7]
        }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return 'bg-green-500';
            case 'in-progress': return 'bg-blue-500';
            case 'pending': return 'bg-gray-300';
            case 'blocked': return 'bg-red-500';
            default: return 'bg-gray-300';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed': return 'CheckCircle';
            case 'in-progress': return 'Clock';
            case 'pending': return 'Circle';
            case 'blocked': return 'AlertCircle';
            default: return 'Circle';
        }
    };

    const getTypeIcon = (type) => {
        return type === 'milestone' ? 'Flag' : 'Package';
    };

    const formatDate = (dateString) => {
        return new Date(dateString)?.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const calculateCriticalPath = () => {
        // Simple critical path calculation for demo
        return timelineData?.filter(item => item?.dependencies?.length > 0 || item?.type === 'milestone');
    };

    const criticalPathItems = calculateCriticalPath();

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Project Timeline</h2>
                <div className="flex items-center space-x-2">
                    <Button
                        variant={selectedView === 'timeline' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedView('timeline')}
                    >
                        Timeline
                    </Button>
                    <Button
                        variant={selectedView === 'critical' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedView('critical')}
                    >
                        Critical Path
                    </Button>
                    <Button variant="outline" size="sm" iconName="Download">
                        Export
                    </Button>
                </div>
            </div>
            {selectedView === 'timeline' && (
                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>

                    <div className="space-y-6">
                        {timelineData?.map((item, index) => (
                            <div key={item?.id} className="relative flex items-start space-x-4">
                                {/* Timeline Node */}
                                <div className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full ${getStatusColor(item?.status)}`}>
                                    <Icon name={getStatusIcon(item?.status)} size={16} color="white" />
                                </div>

                                {/* Content */}
                                <div className="flex-1 bg-gray-50 rounded-lg p-4">
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex items-center space-x-2">
                                            <Icon name={getTypeIcon(item?.type)} size={16} className="text-gray-600" />
                                            <h3 className="font-medium text-gray-900">{item?.title}</h3>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${item?.type === 'milestone' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                                                }`}>
                                                {item?.type}
                                            </span>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-gray-900">{formatDate(item?.date)}</p>
                                            <p className="text-xs text-gray-600 capitalize">{item?.status}</p>
                                        </div>
                                    </div>

                                    <p className="text-sm text-gray-600 mb-3">{item?.description}</p>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-2">
                                            <Icon name="User" size={14} className="text-gray-400" />
                                            <span className="text-sm text-gray-600">{item?.assignedAgent}</span>
                                        </div>

                                        {item?.dependencies?.length > 0 && (
                                            <div className="flex items-center space-x-1">
                                                <Icon name="GitBranch" size={14} className="text-gray-400" />
                                                <span className="text-xs text-gray-500">
                                                    Depends on: {item?.dependencies?.join(', ')}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            {selectedView === 'critical' && (
                <div className="space-y-4">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                        <div className="flex items-center space-x-2 mb-2">
                            <Icon name="AlertTriangle" size={20} className="text-red-600" />
                            <h3 className="font-medium text-red-900">Critical Path Analysis</h3>
                        </div>
                        <p className="text-sm text-red-700">
                            These items are on the critical path. Any delays will impact the project completion date.
                        </p>
                    </div>

                    <div className="grid gap-4">
                        {criticalPathItems?.map((item, index) => (
                            <div key={item?.id} className="border-l-4 border-red-500 bg-white border border-gray-200 rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center space-x-2">
                                        <Icon name={getTypeIcon(item?.type)} size={16} className="text-red-600" />
                                        <h4 className="font-medium text-gray-900">{item?.title}</h4>
                                    </div>
                                    <span className="text-sm font-medium text-red-600">{formatDate(item?.date)}</span>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">{item?.description}</p>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">{item?.assignedAgent}</span>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${item?.status === 'completed' ? 'bg-green-100 text-green-800' :
                                            item?.status === 'in-progress' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                                        }`}>
                                        {item?.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectTimeline;