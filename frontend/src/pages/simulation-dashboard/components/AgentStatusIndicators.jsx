import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const AgentStatusIndicators = () => {
    const [selectedAgent, setSelectedAgent] = useState(null);

    const agents = [
        {
            id: 1,
            name: 'Alex Chen',
            role: 'Senior Developer',
            status: 'coding',
            workload: 85,
            currentTask: 'Implementing user authentication API endpoints',
            efficiency: 92,
            tasksCompleted: 12,
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
            skills: ['React', 'Node.js', 'TypeScript'],
            lastActive: '2 minutes ago'
        },
        {
            id: 2,
            name: 'Sarah Johnson',
            role: 'DevOps Engineer',
            status: 'deploying',
            workload: 70,
            currentTask: 'Configuring CI/CD pipeline for staging environment',
            efficiency: 88,
            tasksCompleted: 8,
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
            skills: ['Docker', 'Kubernetes', 'AWS'],
            lastActive: '1 minute ago'
        },
        {
            id: 3,
            name: 'Mike Rodriguez',
            role: 'QA Tester',
            status: 'testing',
            workload: 60,
            currentTask: 'Running automated regression tests for payment module',
            efficiency: 95,
            tasksCompleted: 15,
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
            skills: ['Selenium', 'Jest', 'Cypress'],
            lastActive: '30 seconds ago'
        },
        {
            id: 4,
            name: 'Emma Wilson',
            role: 'Project Manager',
            status: 'planning',
            workload: 45,
            currentTask: 'Reviewing sprint retrospective and planning next iteration',
            efficiency: 87,
            tasksCompleted: 6,
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
            skills: ['Agile', 'Scrum', 'JIRA'],
            lastActive: '5 minutes ago'
        },
        {
            id: 5,
            name: 'David Kim',
            role: 'Frontend Developer',
            status: 'reviewing',
            workload: 75,
            currentTask: 'Code review for responsive dashboard components',
            efficiency: 90,
            tasksCompleted: 10,
            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
            skills: ['Vue.js', 'CSS', 'Figma'],
            lastActive: '3 minutes ago'
        },
        {
            id: 6,
            name: 'Lisa Park',
            role: 'Security Analyst',
            status: 'idle',
            workload: 25,
            currentTask: 'Waiting for security scan results',
            efficiency: 93,
            tasksCompleted: 4,
            avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
            skills: ['Security', 'Penetration Testing', 'OWASP'],
            lastActive: '10 minutes ago'
        }
    ];

    const getStatusConfig = (status) => {
        switch (status) {
            case 'coding':
                return {
                    color: 'bg-primary text-primary-foreground',
                    icon: 'Code',
                    label: 'Coding',
                    bgColor: 'bg-primary/10'
                };
            case 'testing':
                return {
                    color: 'bg-warning text-warning-foreground',
                    icon: 'TestTube',
                    label: 'Testing',
                    bgColor: 'bg-warning/10'
                };
            case 'reviewing':
                return {
                    color: 'bg-secondary text-secondary-foreground',
                    icon: 'GitPullRequest',
                    label: 'Reviewing',
                    bgColor: 'bg-secondary/10'
                };
            case 'deploying':
                return {
                    color: 'bg-success text-success-foreground',
                    icon: 'Rocket',
                    label: 'Deploying',
                    bgColor: 'bg-success/10'
                };
            case 'planning':
                return {
                    color: 'bg-accent text-accent-foreground',
                    icon: 'Clipboard',
                    label: 'Planning',
                    bgColor: 'bg-accent/10'
                };
            case 'idle':
                return {
                    color: 'bg-muted text-muted-foreground',
                    icon: 'Clock',
                    label: 'Idle',
                    bgColor: 'bg-muted/50'
                };
            default:
                return {
                    color: 'bg-muted text-muted-foreground',
                    icon: 'User',
                    label: 'Unknown',
                    bgColor: 'bg-muted/50'
                };
        }
    };

    const getWorkloadColor = (workload) => {
        if (workload >= 80) return 'bg-error';
        if (workload >= 60) return 'bg-warning';
        if (workload >= 40) return 'bg-primary';
        return 'bg-success';
    };

    return (
        <>
            <div className="bg-card rounded-lg border border-border shadow-subtle">
                <div className="p-6 border-b border-border">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Icon name="Users" size={20} className="text-primary" />
                            <h3 className="text-lg font-semibold text-foreground">Agent Status</h3>
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {agents?.filter(agent => agent?.status !== 'idle')?.length} active
                        </div>
                    </div>
                </div>

                <div className="p-6">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {agents?.map((agent) => {
                            const statusConfig = getStatusConfig(agent?.status);

                            return (
                                <div
                                    key={agent?.id}
                                    onClick={() => setSelectedAgent(agent)}
                                    className="p-4 rounded-lg border border-border hover:border-primary/50 transition-smooth cursor-pointer bg-card hover:shadow-subtle"
                                >
                                    <div className="flex items-start space-x-3">
                                        <div className="relative flex-shrink-0">
                                            <img
                                                src={agent?.avatar}
                                                alt={agent?.name}
                                                className="w-12 h-12 rounded-full object-cover"
                                            />
                                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card ${statusConfig?.bgColor} flex items-center justify-center`}>
                                                <Icon name={statusConfig?.icon} size={8} className="text-foreground" />
                                            </div>
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-1">
                                                <h4 className="font-medium text-foreground truncate">{agent?.name}</h4>
                                                <div className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig?.color}`}>
                                                    {statusConfig?.label}
                                                </div>
                                            </div>

                                            <p className="text-xs text-muted-foreground mb-2">{agent?.role}</p>

                                            <p className="text-sm text-foreground line-clamp-2 mb-3">
                                                {agent?.currentTask}
                                            </p>

                                            {/* Workload Bar */}
                                            <div className="mb-2">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-xs text-muted-foreground">Workload</span>
                                                    <span className="text-xs text-foreground">{agent?.workload}%</span>
                                                </div>
                                                <div className="w-full bg-muted rounded-full h-1.5">
                                                    <div
                                                        className={`h-1.5 rounded-full transition-all duration-300 ${getWorkloadColor(agent?.workload)}`}
                                                        style={{ width: `${agent?.workload}%` }}
                                                    ></div>
                                                </div>
                                            </div>

                                            {/* Stats */}
                                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                                <span>{agent?.tasksCompleted} tasks</span>
                                                <span>{agent?.efficiency}% efficiency</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
            {/* Agent Detail Modal */}
            {selectedAgent && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-card rounded-lg border border-border shadow-elevated max-w-md w-full p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h4 className="text-lg font-semibold text-foreground">Agent Details</h4>
                            <button
                                onClick={() => setSelectedAgent(null)}
                                className="text-muted-foreground hover:text-foreground"
                            >
                                <Icon name="X" size={20} />
                            </button>
                        </div>

                        <div className="flex items-center space-x-4 mb-6">
                            <div className="relative">
                                <img
                                    src={selectedAgent?.avatar}
                                    alt={selectedAgent?.name}
                                    className="w-16 h-16 rounded-full object-cover"
                                />
                                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-card ${getStatusConfig(selectedAgent?.status)?.bgColor} flex items-center justify-center`}>
                                    <Icon name={getStatusConfig(selectedAgent?.status)?.icon} size={10} />
                                </div>
                            </div>

                            <div>
                                <h5 className="font-semibold text-foreground">{selectedAgent?.name}</h5>
                                <p className="text-sm text-muted-foreground">{selectedAgent?.role}</p>
                                <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium mt-1 ${getStatusConfig(selectedAgent?.status)?.color}`}>
                                    <Icon name={getStatusConfig(selectedAgent?.status)?.icon} size={12} />
                                    <span>{getStatusConfig(selectedAgent?.status)?.label}</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-foreground">Current Task</label>
                                <p className="text-sm text-muted-foreground mt-1">{selectedAgent?.currentTask}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-foreground">Workload</label>
                                    <div className="flex items-center space-x-2 mt-1">
                                        <div className="flex-1 bg-muted rounded-full h-2">
                                            <div
                                                className={`h-2 rounded-full ${getWorkloadColor(selectedAgent?.workload)}`}
                                                style={{ width: `${selectedAgent?.workload}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-sm text-foreground">{selectedAgent?.workload}%</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-foreground">Efficiency</label>
                                    <p className="text-sm text-foreground mt-1">{selectedAgent?.efficiency}%</p>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-foreground">Skills</label>
                                <div className="flex flex-wrap gap-1 mt-1">
                                    {selectedAgent?.skills?.map((skill, index) => (
                                        <span
                                            key={index}
                                            className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-border">
                                <div>
                                    <span className="text-sm font-medium text-foreground">Tasks Completed</span>
                                    <p className="text-sm text-muted-foreground">{selectedAgent?.tasksCompleted}</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-sm font-medium text-foreground">Last Active</span>
                                    <p className="text-sm text-muted-foreground">{selectedAgent?.lastActive}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AgentStatusIndicators;