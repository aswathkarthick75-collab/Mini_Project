import React from 'react';
import Icon from '../../../components/AppIcon';

const AgentThoughts = ({ agent, thoughts }) => {
    const getThoughtIcon = (type) => {
        switch (type) {
            case 'analysis': return 'Brain';
            case 'decision': return 'GitBranch';
            case 'implementation': return 'Code';
            case 'review': return 'Eye';
            default: return 'MessageSquare';
        }
    };

    const getThoughtColor = (type) => {
        switch (type) {
            case 'analysis': return 'text-blue-600';
            case 'decision': return 'text-purple-600';
            case 'implementation': return 'text-green-600';
            case 'review': return 'text-orange-600';
            default: return 'text-muted-foreground';
        }
    };

    return (
        <div className="bg-card border border-border rounded-lg">
            <div className="p-4 border-b border-border">
                <h3 className="text-lg font-semibold text-foreground flex items-center">
                    <Icon name="Brain" size={20} className="mr-2" />
                    {agent?.name} - Decision Rationale
                </h3>
            </div>
            <div className="p-4 max-h-96 overflow-y-auto">
                <div className="space-y-4">
                    {thoughts?.map((thought, index) => (
                        <div key={index} className="flex space-x-3">
                            <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center ${getThoughtColor(thought?.type)}`}>
                                <Icon name={getThoughtIcon(thought?.type)} size={16} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                    <span className="text-sm font-medium text-foreground capitalize">
                                        {thought?.type}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        {thought?.timestamp}
                                    </span>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {thought?.content}
                                </p>
                                {thought?.codeSnippet && (
                                    <div className="mt-2 p-2 bg-muted rounded text-xs font-mono">
                                        <code>{thought?.codeSnippet}</code>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AgentThoughts;