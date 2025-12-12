import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import KanbanBoard from './components/KanbanBoard';
import SprintPanel from './components/SprintPanel';
import ProjectTimeline from './components/ProjectTimeline';
import ResourceAllocation from './components/ResourceAllocation';
import ActionPanel from './components/ActionPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ProjectManagementHub = () => {
    const [activeView, setActiveView] = useState('overview');
    const [tasks, setTasks] = useState([]);
    const [sprintData, setSprintData] = useState({});
    const [isLoading, setIsLoading] = useState(true);

    // Mock data initialization
    useEffect(() => {
        const initializeData = () => {
            const mockTasks = [
                {
                    id: 1,
                    title: "User Authentication API",
                    description: "Implement JWT-based authentication system with role-based access control",
                    status: "in-progress",
                    priority: "high",
                    assignedAgent: {
                        name: "Backend Developer AI",
                        type: "developer",
                        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
                    },
                    estimatedHours: 16,
                    progress: 65,
                    dependencies: []
                },
                {
                    id: 2,
                    title: "Database Schema Design",
                    description: "Design and implement the core database schema for user management and content storage",
                    status: "completed",
                    priority: "high",
                    assignedAgent: {
                        name: "Database Architect AI",
                        type: "developer",
                        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face"
                    },
                    estimatedHours: 12,
                    progress: 100,
                    dependencies: []
                },
                {
                    id: 3,
                    title: "Frontend Component Library",
                    description: "Create reusable React components following design system guidelines",
                    status: "review",
                    priority: "medium",
                    assignedAgent: {
                        name: "Frontend Developer AI",
                        type: "developer",
                        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
                    },
                    estimatedHours: 20,
                    progress: 85,
                    dependencies: [2]
                },
                {
                    id: 4,
                    title: "API Integration Testing",
                    description: "Comprehensive testing of all API endpoints with automated test suite",
                    status: "testing",
                    priority: "high",
                    assignedAgent: {
                        name: "QA Tester AI",
                        type: "tester",
                        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face"
                    },
                    estimatedHours: 14,
                    progress: 40,
                    dependencies: [1]
                },
                {
                    id: 5,
                    title: "CI/CD Pipeline Setup",
                    description: "Configure automated deployment pipeline with staging and production environments",
                    status: "backlog",
                    priority: "medium",
                    assignedAgent: {
                        name: "DevOps Engineer AI",
                        type: "devops",
                        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&crop=face"
                    },
                    estimatedHours: 18,
                    progress: 0,
                    dependencies: [1, 3]
                },
                {
                    id: 6,
                    title: "Performance Optimization",
                    description: "Optimize application performance and implement caching strategies",
                    status: "backlog",
                    priority: "low",
                    assignedAgent: {
                        name: "Performance Engineer AI",
                        type: "developer",
                        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
                    },
                    estimatedHours: 22,
                    progress: 0,
                    dependencies: [3, 4]
                }
            ];

            const mockSprintData = {
                storyPoints: 89,
                velocity: 76,
                completion: 68,
                blockers: 2
            };

            const mockVelocityData = [
                {
                    name: "Sarah Chen",
                    role: "Frontend Developer AI",
                    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
                    tasksCompleted: 12,
                    efficiency: 92
                },
                {
                    name: "Marcus Johnson",
                    role: "Backend Developer AI",
                    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
                    tasksCompleted: 15,
                    efficiency: 88
                },
                {
                    name: "Alex Rodriguez",
                    role: "DevOps Engineer AI",
                    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
                    tasksCompleted: 8,
                    efficiency: 95
                },
                {
                    name: "Emma Thompson",
                    role: "QA Tester AI",
                    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
                    tasksCompleted: 10,
                    efficiency: 85
                }
            ];

            const mockCapacityData = [
                { agent: 'Frontend', allocated: 35, available: 5 },
                { agent: 'Backend', allocated: 38, available: 2 },
                { agent: 'DevOps', allocated: 25, available: 15 },
                { agent: 'QA', allocated: 32, available: 8 },
                { agent: 'PM', allocated: 15, available: 25 }
            ];

            setTasks(mockTasks);
            setSprintData({
                ...mockSprintData,
                velocityData: mockVelocityData,
                capacityData: mockCapacityData
            });
            setIsLoading(false);
        };

        initializeData();
    }, []);

    const handleTaskUpdate = (taskId, updates) => {
        setTasks(prevTasks =>
            prevTasks?.map(task =>
                task?.id === taskId ? { ...task, ...updates } : task
            )
        );
    };

    const handleTaskMove = (taskId, newStatus) => {
        setTasks(prevTasks =>
            prevTasks?.map(task =>
                task?.id === taskId ? { ...task, status: newStatus } : task
            )
        );
    };

    const handleScopeAdjust = (scopeData) => {
        console.log('Adjusting sprint scope:', scopeData);
        // Implementation for scope adjustment
    };

    const handleTaskReassign = (reassignData) => {
        console.log('Reassigning task:', reassignData);
        // Implementation for task reassignment
    };

    const handleGenerateReport = (reportData) => {
        console.log('Generating report:', reportData);
        // Implementation for report generation
    };

    const breadcrumbItems = [
        { label: 'Dashboard', path: '/simulation-dashboard' },
        { label: 'Project Management Hub', path: '/project-management-hub' }
    ];

    const viewOptions = [
        { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
        { id: 'kanban', label: 'Kanban Board', icon: 'Columns' },
        { id: 'timeline', label: 'Timeline', icon: 'Calendar' },
        { id: 'resources', label: 'Resources', icon: 'Users' },
        { id: 'analytics', label: 'Analytics', icon: 'BarChart3' }
    ];

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="pt-16">
                    <div className="flex items-center justify-center h-96">
                        <div className="flex items-center space-x-2">
                            <Icon name="Loader2" size={24} className="animate-spin text-primary" />
                            <span className="text-lg text-muted-foreground">Loading project data...</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <div className="pt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <Breadcrumb items={breadcrumbItems} />

                    {/* Page Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-foreground">Project Management Hub</h1>
                            <p className="text-muted-foreground mt-2">
                                Oversee AI-driven project planning, task assignment, and progress tracking
                            </p>
                        </div>
                        <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-2 px-3 py-2 bg-green-50 text-green-700 rounded-lg">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-sm font-medium">Sprint Active</span>
                            </div>
                            <Button variant="outline" iconName="Settings">
                                Settings
                            </Button>
                        </div>
                    </div>

                    {/* View Navigation */}
                    <div className="flex items-center space-x-1 mb-6 bg-white rounded-lg p-1 border border-gray-200">
                        {viewOptions?.map((option) => (
                            <button
                                key={option?.id}
                                onClick={() => setActiveView(option?.id)}
                                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeView === option?.id
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                    }`}
                            >
                                <Icon name={option?.icon} size={16} />
                                <span>{option?.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="space-y-6">
                        {activeView === 'overview' && (
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                <div className="lg:col-span-2">
                                    <KanbanBoard
                                        tasks={tasks}
                                        onTaskUpdate={handleTaskUpdate}
                                        onTaskMove={handleTaskMove}
                                    />
                                </div>
                                <div className="space-y-6">
                                    <SprintPanel
                                        sprintData={sprintData}
                                        velocityData={sprintData?.velocityData}
                                        capacityData={sprintData?.capacityData}
                                    />
                                </div>
                            </div>
                        )}

                        {activeView === 'kanban' && (
                            <KanbanBoard
                                tasks={tasks}
                                onTaskUpdate={handleTaskUpdate}
                                onTaskMove={handleTaskMove}
                            />
                        )}

                        {activeView === 'timeline' && (
                            <ProjectTimeline
                                milestones={[]}
                                deliverables={[]}
                            />
                        )}

                        {activeView === 'resources' && (
                            <ResourceAllocation
                                allocationData={[]}
                                workloadData={[]}
                            />
                        )}

                        {activeView === 'analytics' && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <SprintPanel
                                    sprintData={sprintData}
                                    velocityData={sprintData?.velocityData}
                                    capacityData={sprintData?.capacityData}
                                />
                                <ResourceAllocation
                                    allocationData={[]}
                                    workloadData={[]}
                                />
                            </div>
                        )}

                        {/* Action Panel - Always visible */}
                        <ActionPanel
                            onScopeAdjust={handleScopeAdjust}
                            onTaskReassign={handleTaskReassign}
                            onGenerateReport={handleGenerateReport}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectManagementHub;