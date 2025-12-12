import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AgentSelector = ({ agents, selectedAgent, onAgentSelect }) => {
    return (
        <div className="bg-card border border-border rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="Users" size={20} className="mr-2" />
                Active Agents
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {agents?.map((agent) => (
                    <Button
                        key={agent?.id}
                        variant={selectedAgent?.id === agent?.id ? "default" : "outline"}
                        onClick={() => onAgentSelect(agent)}
                        className="flex items-center justify-start p-3 h-auto"
                    >
                        <div className="flex items-center space-x-3 w-full">
                            <div className={`w-3 h-3 rounded-full ${agent?.status === 'active' ? 'bg-success animate-pulse' : 'bg-muted-foreground'}`}></div>
                            <div className="flex-1 text-left">
                                <div className="font-medium text-sm">{agent?.name}</div>
                                <div className="text-xs opacity-70">{agent?.role}</div>
                            </div>
                            <Icon name={agent?.icon} size={16} />
                        </div>
                    </Button>
                ))}
            </div>
        </div>
    );
};

export default AgentSelector;