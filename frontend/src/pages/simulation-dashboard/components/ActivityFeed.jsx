import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ActivityFeed = () => {
    const [activities, setActivities] = useState([]);
    const [filter, setFilter] = useState('all');

    // Mock real-time activity data
    const mockActivities = [
        {
            id: 1,
            agent: 'Alex Chen',
            role: 'Senior Developer',
            action: 'Completed code review for user authentication module',
            timestamp: new Date(Date.now() - 300000),
            type: 'review',
            status: 'completed',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
        },
        {
            id: 2,
            agent: 'Sarah Johnson',
            role: 'DevOps Engineer',
            action: 'Deployed build #247 to staging environment',
            timestamp: new Date(Date.now() - 600000),
            type: 'deployment',
            status: 'success',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
        },
        {
            id: 3,
            agent: 'Mike Rodriguez',
            role: 'QA Tester',
            action: 'Running automated test suite for payment integration',
            timestamp: new Date(Date.now() - 900000),
            type: 'testing',
            status: 'in-progress',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
        },
        {
            id: 4,
            agent: 'Emma Wilson',
            role: 'Project Manager',
            action: 'Updated sprint backlog with 5 new user stories',
            timestamp: new Date(Date.now() - 1200000),
            type: 'management',
            status: 'completed',
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
        },
        {
            id: 5,
            agent: 'David Kim',
            role: 'Frontend Developer',
            action: 'Implementing responsive design for dashboard components',
            timestamp: new Date(Date.now() - 1500000),
            type: 'coding',
            status: 'in-progress',
            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
        },
        {
            id: 6,
            agent: 'Lisa Park',
            role: 'Security Analyst',
            action: 'Completed vulnerability scan - 2 medium issues found',
            timestamp: new Date(Date.now() - 1800000),
            type: 'security',
            status: 'attention',
            avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
        }
    ];

    useEffect(() => {
        setActivities(mockActivities);

        // Simulate real-time updates
        const interval = setInterval(() => {
            const newActivity = {
                id: Date.now(),
                agent: 'System',
                role: 'Automated',
                action: 'Generated new test case for API endpoint validation',
                timestamp: new Date(),
                type: 'testing',
                status: 'completed',
                avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face'
            };

            setActivities(prev => [newActivity, ...prev?.slice(0, 9)]);
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed':
                return { name: 'CheckCircle', color: 'text-success' };
            case 'in-progress':
                return { name: 'Clock', color: 'text-warning' };
            case 'attention':
                return { name: 'AlertTriangle', color: 'text-error' };
            case 'success':
                return { name: 'CheckCircle2', color: 'text-success' };
            default:
                return { name: 'Circle', color: 'text-muted-foreground' };
        }
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'coding':
                return 'Code';
            case 'review':
                return 'GitPullRequest';
            case 'deployment':
                return 'Rocket';
            case 'testing':
                return 'TestTube';
            case 'management':
                return 'Clipboard';
            case 'security':
                return 'Shield';
            default:
                return 'Activity';
        }
    };

    const formatTimestamp = (timestamp) => {
        const now = new Date();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
        return timestamp?.toLocaleDateString();
    };

    const filterTypes = [
        { value: 'all', label: 'All Activities', icon: 'Activity' },
        { value: 'coding', label: 'Coding', icon: 'Code' },
        { value: 'review', label: 'Reviews', icon: 'GitPullRequest' },
        { value: 'deployment', label: 'Deployments', icon: 'Rocket' },
        { value: 'testing', label: 'Testing', icon: 'TestTube' },
        { value: 'management', label: 'Management', icon: 'Clipboard' }
    ];

    const filteredActivities = filter === 'all'
        ? activities
        : activities?.filter(activity => activity?.type === filter);

    return (
        <div className="bg-card rounded-lg border border-border shadow-subtle">
            <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                        <Icon name="Activity" size={20} className="text-primary" />
                        <h3 className="text-lg font-semibold text-foreground">Live Activity Feed</h3>
                        <div className="flex items-center space-x-1 px-2 py-1 bg-success/10 text-success rounded-full text-xs">
                            <div className="w-1.5 h-1.5 bg-success rounded-full animate-pulse"></div>
                            <span>Live</span>
                        </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                        {filteredActivities?.length} activities
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-2">
                    {filterTypes?.map((type) => (
                        <button
                            key={type?.value}
                            onClick={() => setFilter(type?.value)}
                            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth ${filter === type?.value
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
                                }`}
                        >
                            <Icon name={type?.icon} size={14} />
                            <span>{type?.label}</span>
                        </button>
                    ))}
                </div>
            </div>
            <div className="max-h-96 overflow-y-auto">
                {filteredActivities?.length === 0 ? (
                    <div className="p-8 text-center">
                        <Icon name="Inbox" size={48} className="text-muted-foreground/50 mx-auto mb-3" />
                        <p className="text-muted-foreground">No activities found for this filter</p>
                    </div>
                ) : (
                    <div className="divide-y divide-border">
                        {filteredActivities?.map((activity) => {
                            const statusIcon = getStatusIcon(activity?.status);
                            const typeIcon = getTypeIcon(activity?.type);

                            return (
                                <div key={activity?.id} className="p-4 hover:bg-muted/50 transition-smooth">
                                    <div className="flex items-start space-x-3">
                                        <div className="flex-shrink-0">
                                            <img
                                                src={activity?.avatar}
                                                alt={activity?.agent}
                                                className="w-10 h-10 rounded-full object-cover"
                                            />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center space-x-2 mb-1">
                                                <span className="font-medium text-foreground">{activity?.agent}</span>
                                                <span className="text-xs text-muted-foreground">•</span>
                                                <span className="text-xs text-muted-foreground">{activity?.role}</span>
                                                <div className="flex items-center space-x-1">
                                                    <Icon name={typeIcon} size={12} className="text-muted-foreground" />
                                                </div>
                                            </div>

                                            <p className="text-sm text-foreground mb-2">{activity?.action}</p>

                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-muted-foreground">
                                                    {formatTimestamp(activity?.timestamp)}
                                                </span>
                                                <div className="flex items-center space-x-1">
                                                    <Icon
                                                        name={statusIcon?.name}
                                                        size={14}
                                                        className={statusIcon?.color}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ActivityFeed;