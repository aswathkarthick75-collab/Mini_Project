import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const InterventionControls = ({ onIntervention }) => {
    const [interventionType, setInterventionType] = useState('');
    const [suggestion, setSuggestion] = useState('');
    const [priority, setPriority] = useState('medium');

    const interventionTypes = [
        { value: 'suggestion', label: 'Code Suggestion' },
        { value: 'priority', label: 'Priority Adjustment' },
        { value: 'guidance', label: 'Task Guidance' },
        { value: 'review', label: 'Review Request' }
    ];

    const priorityOptions = [
        { value: 'low', label: 'Low Priority' },
        { value: 'medium', label: 'Medium Priority' },
        { value: 'high', label: 'High Priority' }
    ];

    const handleSubmit = () => {
        if (interventionType && suggestion?.trim()) {
            onIntervention({
                type: interventionType,
                content: suggestion,
                priority: priority,
                timestamp: new Date()?.toLocaleTimeString()
            });
            setSuggestion('');
            setInterventionType('');
        }
    };

    const quickActions = [
        { label: 'Pause Agent', icon: 'Pause', action: 'pause' },
        { label: 'Resume Agent', icon: 'Play', action: 'resume' },
        { label: 'Reset Task', icon: 'RotateCcw', action: 'reset' },
        { label: 'Skip Task', icon: 'SkipForward', action: 'skip' }
    ];

    return (
        <div className="bg-card border border-border rounded-lg">
            <div className="p-4 border-b border-border">
                <h3 className="text-lg font-semibold text-foreground flex items-center">
                    <Icon name="Settings" size={20} className="mr-2" />
                    Intervention Controls
                </h3>
            </div>
            <div className="p-4 space-y-4">
                {/* Quick Actions */}
                <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Quick Actions</label>
                    <div className="grid grid-cols-2 gap-2">
                        {quickActions?.map((action, index) => (
                            <Button
                                key={index}
                                variant="outline"
                                size="sm"
                                onClick={() => onIntervention({ type: 'quick-action', action: action?.action })}
                                className="flex items-center space-x-2"
                            >
                                <Icon name={action?.icon} size={14} />
                                <span className="text-xs">{action?.label}</span>
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Intervention Form */}
                <div className="space-y-3">
                    <Select
                        label="Intervention Type"
                        options={interventionTypes}
                        value={interventionType}
                        onChange={setInterventionType}
                        placeholder="Select intervention type"
                    />

                    <Input
                        label="Suggestion/Guidance"
                        type="text"
                        placeholder="Enter your guidance for the agent..."
                        value={suggestion}
                        onChange={(e) => setSuggestion(e?.target?.value)}
                    />

                    <Select
                        label="Priority Level"
                        options={priorityOptions}
                        value={priority}
                        onChange={setPriority}
                    />

                    <Button
                        onClick={handleSubmit}
                        disabled={!interventionType || !suggestion?.trim()}
                        className="w-full"
                    >
                        <Icon name="Send" size={16} className="mr-2" />
                        Send Intervention
                    </Button>
                </div>

                {/* Agent Status Controls */}
                <div className="pt-4 border-t border-border">
                    <label className="text-sm font-medium text-foreground mb-2 block">Agent Behavior</label>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                            <span className="text-sm text-foreground">Auto-commit changes</span>
                            <Button variant="ghost" size="sm">
                                <Icon name="ToggleRight" size={16} className="text-success" />
                            </Button>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                            <span className="text-sm text-foreground">Request approval</span>
                            <Button variant="ghost" size="sm">
                                <Icon name="ToggleLeft" size={16} className="text-muted-foreground" />
                            </Button>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                            <span className="text-sm text-foreground">Verbose logging</span>
                            <Button variant="ghost" size="sm">
                                <Icon name="ToggleRight" size={16} className="text-success" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InterventionControls;