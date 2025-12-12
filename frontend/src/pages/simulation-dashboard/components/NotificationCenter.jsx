import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCenter = () => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const [filter, setFilter] = useState('all');

    const mockNotifications = [
        {
            id: 1,
            type: 'critical',
            title: 'Deployment Failed',
            message: 'Production deployment for E-commerce Platform failed due to database connection timeout',
            timestamp: new Date(Date.now() - 300000),
            read: false,
            action: 'View Logs',
            source: 'DevOps Pipeline'
        },
        {
            id: 2,
            type: 'warning',
            title: 'High Memory Usage',
            message: 'Agent Alex Chen is experiencing high memory usage (85%) during code generation',
            timestamp: new Date(Date.now() - 600000),
            read: false,
            action: 'Monitor Agent',
            source: 'System Monitor'
        },
        {
            id: 3,
            type: 'success',
            title: 'Code Review Completed',
            message: 'Mike Rodriguez completed code review for user authentication module with 2 suggestions',
            timestamp: new Date(Date.now() - 900000),
            read: true,
            action: 'View Review',
            source: 'Code Review'
        },
        {
            id: 4,
            type: 'info',
            title: 'Sprint Planning Started',
            message: 'Emma Wilson initiated sprint planning session for Mobile Banking App project',
            timestamp: new Date(Date.now() - 1200000),
            read: false,
            action: 'Join Session',
            source: 'Project Management'
        },
        {
            id: 5,
            type: 'warning',
            title: 'Security Scan Alert',
            message: 'Lisa Park detected 3 medium-severity vulnerabilities in payment processing module',
            timestamp: new Date(Date.now() - 1500000),
            read: true,
            action: 'Review Issues',
            source: 'Security Scanner'
        },
        {
            id: 6,
            type: 'success',
            title: 'Tests Passed',
            message: 'Automated test suite completed successfully with 98% coverage for dashboard components',
            timestamp: new Date(Date.now() - 1800000),
            read: true,
            action: 'View Report',
            source: 'Test Runner'
        }
    ];

    useEffect(() => {
        setNotifications(mockNotifications);
        setUnreadCount(mockNotifications?.filter(n => !n?.read)?.length);

        // Simulate new notifications
        const interval = setInterval(() => {
            const newNotification = {
                id: Date.now(),
                type: 'info',
                title: 'New Task Assigned',
                message: 'System automatically assigned new task to available agent',
                timestamp: new Date(),
                read: false,
                action: 'View Task',
                source: 'Task Manager'
            };

            setNotifications(prev => [newNotification, ...prev?.slice(0, 9)]);
            setUnreadCount(prev => prev + 1);
        }, 45000);

        return () => clearInterval(interval);
    }, []);

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'critical':
                return { name: 'AlertTriangle', color: 'text-error' };
            case 'warning':
                return { name: 'AlertCircle', color: 'text-warning' };
            case 'success':
                return { name: 'CheckCircle', color: 'text-success' };
            case 'info':
                return { name: 'Info', color: 'text-primary' };
            default:
                return { name: 'Bell', color: 'text-muted-foreground' };
        }
    };

    const getNotificationBg = (type, read) => {
        const baseClasses = read ? 'opacity-60' : '';
        switch (type) {
            case 'critical':
                return `bg-error/5 border-error/20 ${baseClasses}`;
            case 'warning':
                return `bg-warning/5 border-warning/20 ${baseClasses}`;
            case 'success':
                return `bg-success/5 border-success/20 ${baseClasses}`;
            case 'info':
                return `bg-primary/5 border-primary/20 ${baseClasses}`;
            default:
                return `bg-muted/50 border-border ${baseClasses}`;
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

    const markAsRead = (id) => {
        setNotifications(prev =>
            prev?.map(notification =>
                notification?.id === id
                    ? { ...notification, read: true }
                    : notification
            )
        );
        setUnreadCount(prev => Math.max(0, prev - 1));
    };

    const markAllAsRead = () => {
        setNotifications(prev =>
            prev?.map(notification => ({ ...notification, read: true }))
        );
        setUnreadCount(0);
    };

    const clearAll = () => {
        setNotifications([]);
        setUnreadCount(0);
    };

    const filterTypes = [
        { value: 'all', label: 'All', icon: 'Bell' },
        { value: 'critical', label: 'Critical', icon: 'AlertTriangle' },
        { value: 'warning', label: 'Warnings', icon: 'AlertCircle' },
        { value: 'success', label: 'Success', icon: 'CheckCircle' },
        { value: 'info', label: 'Info', icon: 'Info' }
    ];

    const filteredNotifications = filter === 'all'
        ? notifications
        : notifications?.filter(notification => notification?.type === filter);

    return (
        <div className="relative">
            {/* Notification Bell */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 text-muted-foreground hover:text-foreground transition-smooth"
            >
                <Icon name="Bell" size={20} />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>
            {/* Notification Panel */}
            {isOpen && (
                <>
                    <div className="absolute right-0 top-full mt-2 w-96 bg-popover border border-border rounded-lg shadow-elevated z-50 max-h-96 overflow-hidden">
                        {/* Header */}
                        <div className="p-4 border-b border-border">
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="font-semibold text-foreground">Notifications</h4>
                                <div className="flex items-center space-x-2">
                                    {unreadCount > 0 && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={markAllAsRead}
                                            className="text-xs"
                                        >
                                            Mark all read
                                        </Button>
                                    )}
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={clearAll}
                                        className="text-xs"
                                    >
                                        Clear all
                                    </Button>
                                </div>
                            </div>

                            {/* Filter Tabs */}
                            <div className="flex space-x-1">
                                {filterTypes?.map((type) => (
                                    <button
                                        key={type?.value}
                                        onClick={() => setFilter(type?.value)}
                                        className={`flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-medium transition-smooth ${filter === type?.value
                                                ? 'bg-primary text-primary-foreground'
                                                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                            }`}
                                    >
                                        <Icon name={type?.icon} size={12} />
                                        <span>{type?.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Notifications List */}
                        <div className="max-h-80 overflow-y-auto">
                            {filteredNotifications?.length === 0 ? (
                                <div className="p-8 text-center">
                                    <Icon name="Inbox" size={48} className="text-muted-foreground/50 mx-auto mb-3" />
                                    <p className="text-muted-foreground">No notifications</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-border">
                                    {filteredNotifications?.map((notification) => {
                                        const icon = getNotificationIcon(notification?.type);

                                        return (
                                            <div
                                                key={notification?.id}
                                                className={`p-4 hover:bg-muted/50 transition-smooth border-l-4 ${getNotificationBg(notification?.type, notification?.read)}`}
                                                onClick={() => !notification?.read && markAsRead(notification?.id)}
                                            >
                                                <div className="flex items-start space-x-3">
                                                    <div className="flex-shrink-0 mt-0.5">
                                                        <Icon name={icon?.name} size={16} className={icon?.color} />
                                                    </div>

                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center justify-between mb-1">
                                                            <h5 className="font-medium text-foreground text-sm">
                                                                {notification?.title}
                                                            </h5>
                                                            {!notification?.read && (
                                                                <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                                                            )}
                                                        </div>

                                                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                                                            {notification?.message}
                                                        </p>

                                                        <div className="flex items-center justify-between">
                                                            <span className="text-xs text-muted-foreground">
                                                                {notification?.source} • {formatTimestamp(notification?.timestamp)}
                                                            </span>

                                                            {notification?.action && (
                                                                <button className="text-xs text-primary hover:text-primary/80 font-medium">
                                                                    {notification?.action}
                                                                </button>
                                                            )}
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

                    {/* Overlay */}
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />
                </>
            )}
        </div>
    );
};

export default NotificationCenter;