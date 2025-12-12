import React from 'react';
import Icon from '../../../components/AppIcon';

const ProjectSummaryCards = () => {
    const projects = [
        {
            id: 1,
            name: 'E-commerce Platform',
            description: 'Full-stack web application with payment integration',
            progress: 78,
            status: 'active',
            sprint: 'Sprint 3',
            teamSize: 6,
            dueDate: '2025-01-15',
            priority: 'high',
            technologies: ['React', 'Node.js', 'PostgreSQL'],
            currentPhase: 'Development',
            completedTasks: 23,
            totalTasks: 31,
            lastActivity: '2 minutes ago'
        },
        {
            id: 2,
            name: 'Mobile Banking App',
            description: 'Secure mobile application for financial transactions',
            progress: 45,
            status: 'active',
            sprint: 'Sprint 2',
            teamSize: 8,
            dueDate: '2025-02-28',
            priority: 'critical',
            technologies: ['React Native', 'Express', 'MongoDB'],
            currentPhase: 'Testing',
            completedTasks: 18,
            totalTasks: 40,
            lastActivity: '5 minutes ago'
        },
        {
            id: 3,
            name: 'Analytics Dashboard',
            description: 'Real-time data visualization and reporting system',
            progress: 92,
            status: 'review',
            sprint: 'Sprint 4',
            teamSize: 4,
            dueDate: '2025-01-08',
            priority: 'medium',
            technologies: ['Vue.js', 'Python', 'Redis'],
            currentPhase: 'Code Review',
            completedTasks: 36,
            totalTasks: 39,
            lastActivity: '1 hour ago'
        }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'active':
                return 'bg-success/10 text-success border-success/20';
            case 'review':
                return 'bg-warning/10 text-warning border-warning/20';
            case 'completed':
                return 'bg-primary/10 text-primary border-primary/20';
            case 'paused':
                return 'bg-muted text-muted-foreground border-border';
            default:
                return 'bg-muted text-muted-foreground border-border';
        }
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'critical':
                return 'bg-error/10 text-error';
            case 'high':
                return 'bg-warning/10 text-warning';
            case 'medium':
                return 'bg-primary/10 text-primary';
            case 'low':
                return 'bg-muted text-muted-foreground';
            default:
                return 'bg-muted text-muted-foreground';
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date?.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getProgressColor = (progress) => {
        if (progress >= 80) return 'bg-success';
        if (progress >= 60) return 'bg-primary';
        if (progress >= 40) return 'bg-warning';
        return 'bg-error';
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <Icon name="FolderOpen" size={20} className="text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Active Projects</h3>
                </div>
                <div className="text-sm text-muted-foreground">
                    {projects?.length} projects
                </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects?.map((project) => (
                    <div
                        key={project?.id}
                        className="bg-card rounded-lg border border-border shadow-subtle hover:shadow-elevated transition-smooth p-6"
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                                <h4 className="font-semibold text-foreground mb-1">{project?.name}</h4>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                    {project?.description}
                                </p>
                            </div>
                            <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(project?.priority)}`}>
                                {project?.priority}
                            </div>
                        </div>

                        {/* Progress */}
                        <div className="mb-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-foreground">Progress</span>
                                <span className="text-sm text-muted-foreground">{project?.progress}%</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                                <div
                                    className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(project?.progress)}`}
                                    style={{ width: `${project?.progress}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Status and Phase */}
                        <div className="flex items-center justify-between mb-4">
                            <div className={`px-2 py-1 rounded-md text-xs font-medium border ${getStatusColor(project?.status)}`}>
                                {project?.currentPhase}
                            </div>
                            <div className="text-xs text-muted-foreground">
                                {project?.sprint}
                            </div>
                        </div>

                        {/* Tasks */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-2">
                                <Icon name="CheckSquare" size={14} className="text-muted-foreground" />
                                <span className="text-sm text-foreground">
                                    {project?.completedTasks}/{project?.totalTasks} tasks
                                </span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Icon name="Users" size={14} className="text-muted-foreground" />
                                <span className="text-sm text-foreground">{project?.teamSize}</span>
                            </div>
                        </div>

                        {/* Technologies */}
                        <div className="mb-4">
                            <div className="flex flex-wrap gap-1">
                                {project?.technologies?.slice(0, 3)?.map((tech, index) => (
                                    <span
                                        key={index}
                                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                                    >
                                        {tech}
                                    </span>
                                ))}
                                {project?.technologies?.length > 3 && (
                                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                                        +{project?.technologies?.length - 3}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                            <div className="flex items-center space-x-2">
                                <Icon name="Calendar" size={14} className="text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">
                                    Due {formatDate(project?.dueDate)}
                                </span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                                <span className="text-xs text-muted-foreground">
                                    {project?.lastActivity}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProjectSummaryCards;