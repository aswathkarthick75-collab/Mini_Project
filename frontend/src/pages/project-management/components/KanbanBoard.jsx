import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const KanbanBoard = ({ tasks, onTaskUpdate, onTaskMove }) => {
    const [draggedTask, setDraggedTask] = useState(null);

    const columns = [
        { id: 'backlog', title: 'Backlog', color: 'bg-gray-100', count: tasks?.filter(t => t?.status === 'backlog')?.length },
        { id: 'in-progress', title: 'In Progress', color: 'bg-blue-100', count: tasks?.filter(t => t?.status === 'in-progress')?.length },
        { id: 'review', title: 'Code Review', color: 'bg-yellow-100', count: tasks?.filter(t => t?.status === 'review')?.length },
        { id: 'testing', title: 'Testing', color: 'bg-purple-100', count: tasks?.filter(t => t?.status === 'testing')?.length },
        { id: 'completed', title: 'Completed', color: 'bg-green-100', count: tasks?.filter(t => t?.status === 'completed')?.length }
    ];

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'text-red-600 bg-red-50';
            case 'medium': return 'text-yellow-600 bg-yellow-50';
            case 'low': return 'text-green-600 bg-green-50';
            default: return 'text-gray-600 bg-gray-50';
        }
    };

    const getAgentAvatar = (agentType) => {
        const avatars = {
            'developer': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
            'reviewer': 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
            'devops': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
            'tester': 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
            'manager': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&crop=face'
        };
        return avatars?.[agentType] || avatars?.developer;
    };

    const handleDragStart = (e, task) => {
        setDraggedTask(task);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e) => {
        e?.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, columnId) => {
        e?.preventDefault();
        if (draggedTask && draggedTask?.status !== columnId) {
            onTaskMove(draggedTask?.id, columnId);
        }
        setDraggedTask(null);
    };

    const TaskCard = ({ task }) => (
        <div
            draggable
            onDragStart={(e) => handleDragStart(e, task)}
            className="bg-white rounded-lg border border-gray-200 p-4 mb-3 shadow-sm hover:shadow-md transition-shadow cursor-move"
        >
            <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-gray-900 text-sm leading-tight">{task?.title}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task?.priority)}`}>
                    {task?.priority}
                </span>
            </div>

            <p className="text-gray-600 text-xs mb-3 line-clamp-2">{task?.description}</p>

            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                    <img
                        src={getAgentAvatar(task?.assignedAgent?.type)}
                        alt={task?.assignedAgent?.name}
                        className="w-6 h-6 rounded-full"
                    />
                    <span className="text-xs text-gray-600">{task?.assignedAgent?.name}</span>
                </div>
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <Icon name="Clock" size={12} />
                    <span>{task?.estimatedHours}h</span>
                </div>
            </div>

            {task?.dependencies?.length > 0 && (
                <div className="flex items-center space-x-1 mb-2">
                    <Icon name="GitBranch" size={12} className="text-gray-400" />
                    <span className="text-xs text-gray-500">{task?.dependencies?.length} dependencies</span>
                </div>
            )}

            <div className="flex items-center justify-between">
                <div className="w-full bg-gray-200 rounded-full h-1.5 mr-2">
                    <div
                        className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${task?.progress}%` }}
                    ></div>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap">{task?.progress}%</span>
            </div>
        </div>
    );

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Project Board</h2>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" iconName="Filter">
                        Filter
                    </Button>
                    <Button variant="outline" size="sm" iconName="Search">
                        Search
                    </Button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 min-h-[600px]">
                {columns?.map((column) => (
                    <div
                        key={column?.id}
                        className={`${column?.color} rounded-lg p-4`}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, column?.id)}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-medium text-gray-900">{column?.title}</h3>
                            <span className="bg-white text-gray-600 text-xs px-2 py-1 rounded-full">
                                {column?.count}
                            </span>
                        </div>

                        <div className="space-y-3">
                            {tasks?.filter(task => task?.status === column?.id)?.map(task => (
                                <TaskCard key={task?.id} task={task} />
                            ))}
                        </div>

                        {column?.id === 'backlog' && (
                            <Button
                                variant="ghost"
                                size="sm"
                                className="w-full mt-3 border-2 border-dashed border-gray-300 text-gray-500 hover:border-gray-400 hover:text-gray-600"
                                iconName="Plus"
                            >
                                Add Task
                            </Button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default KanbanBoard;