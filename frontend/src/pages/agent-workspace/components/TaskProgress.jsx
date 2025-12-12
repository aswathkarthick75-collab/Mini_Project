import React from 'react';
import Icon from '../../../components/AppIcon';

const TaskProgress = ({ tasks }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return 'text-success bg-success/10';
            case 'in-progress': return 'text-warning bg-warning/10';
            case 'pending': return 'text-muted-foreground bg-muted';
            case 'blocked': return 'text-destructive bg-destructive/10';
            default: return 'text-muted-foreground bg-muted';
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

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'text-destructive';
            case 'medium': return 'text-warning';
            case 'low': return 'text-success';
            default: return 'text-muted-foreground';
        }
    };

    return (
        <div className="bg-card border border-border rounded-lg">
            <div className="p-4 border-b border-border">
                <h3 className="text-lg font-semibold text-foreground flex items-center">
                    <Icon name="CheckSquare" size={20} className="mr-2" />
                    Task Progress
                </h3>
            </div>
            <div className="p-4">
                <div className="space-y-4">
                    {tasks?.map((task, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:bg-muted/30 transition-smooth">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getStatusColor(task?.status)}`}>
                                <Icon name={getStatusIcon(task?.status)} size={16} />
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                    <h4 className="font-medium text-foreground">{task?.title}</h4>
                                    <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(task?.priority)} bg-current/10`}>
                                        {task?.priority}
                                    </span>
                                </div>

                                <p className="text-sm text-muted-foreground mb-2">{task?.description}</p>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                                        <span className="flex items-center">
                                            <Icon name="Clock" size={12} className="mr-1" />
                                            {task?.estimatedTime}
                                        </span>
                                        <span className="flex items-center">
                                            <Icon name="User" size={12} className="mr-1" />
                                            {task?.assignee}
                                        </span>
                                    </div>

                                    {task?.progress !== undefined && (
                                        <div className="flex items-center space-x-2">
                                            <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary transition-all duration-300"
                                                    style={{ width: `${task?.progress}%` }}
                                                ></div>
                                            </div>
                                            <span className="text-xs text-muted-foreground">{task?.progress}%</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TaskProgress;