import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WorkflowOptimizationPanel = () => {
    const [selectedRecommendation, setSelectedRecommendation] = useState(null);

    const recommendations = [
        {
            id: 1,
            type: 'bottleneck',
            priority: 'high',
            title: 'Code Review Bottleneck Detected',
            description: 'Average review time has increased by 23% in the last sprint. Consider adding another reviewer or implementing automated pre-checks.',
            impact: 'Reduce cycle time by 2.5 days',
            effort: 'Medium',
            icon: 'AlertTriangle',
            color: 'red'
        },
        {
            id: 2,
            type: 'optimization',
            priority: 'medium',
            title: 'Parallel Testing Opportunity',
            description: 'QA testing could be parallelized with development for feature branches to reduce overall delivery time.',
            impact: 'Reduce delivery time by 1.8 days',
            effort: 'Low',
            icon: 'Zap',
            color: 'orange'
        },
        {
            id: 3,
            type: 'skill',
            priority: 'medium',
            title: 'Cross-Training Recommendation',
            description: 'DevOps agent shows high capacity. Cross-training in code review could improve team flexibility.',
            impact: 'Improve team resilience by 15%',
            effort: 'High',
            icon: 'Users',
            color: 'blue'
        },
        {
            id: 4,
            type: 'automation',
            priority: 'low',
            title: 'Automated Documentation',
            description: 'Implement automated documentation generation to reduce manual effort and improve consistency.',
            impact: 'Save 4 hours per sprint',
            effort: 'Medium',
            icon: 'FileText',
            color: 'green'
        }
    ];

    const bottlenecks = [
        {
            id: 1,
            process: 'Code Review',
            avgTime: '2.3 days',
            increase: '+23%',
            agents: ['Sarah Johnson'],
            severity: 'high'
        },
        {
            id: 2,
            process: 'Deployment Pipeline',
            avgTime: '45 minutes',
            increase: '+12%',
            agents: ['Mike Rodriguez'],
            severity: 'medium'
        },
        {
            id: 3,
            process: 'Bug Triage',
            avgTime: '1.2 days',
            increase: '+8%',
            agents: ['Emily Davis', 'David Kim'],
            severity: 'low'
        }
    ];

    const getPriorityColor = (priority) => {
        const colors = {
            high: 'bg-red-100 text-red-800 border-red-200',
            medium: 'bg-orange-100 text-orange-800 border-orange-200',
            low: 'bg-blue-100 text-blue-800 border-blue-200'
        };
        return colors?.[priority] || colors?.medium;
    };

    const getSeverityColor = (severity) => {
        const colors = {
            high: 'text-red-600',
            medium: 'text-orange-600',
            low: 'text-blue-600'
        };
        return colors?.[severity] || colors?.medium;
    };

    const getIconColor = (color) => {
        const colors = {
            red: 'text-red-600',
            orange: 'text-orange-600',
            blue: 'text-blue-600',
            green: 'text-green-600'
        };
        return colors?.[color] || colors?.blue;
    };

    return (
        <div className="space-y-6">
            {/* Optimization Recommendations */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-foreground">Optimization Recommendations</h3>
                    <Button variant="outline" size="sm" iconName="RefreshCw">
                        Refresh Analysis
                    </Button>
                </div>

                <div className="space-y-4">
                    {recommendations?.map((rec) => (
                        <div
                            key={rec?.id}
                            className={`border rounded-lg p-4 cursor-pointer transition-smooth ${selectedRecommendation === rec?.id
                                    ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                                }`}
                            onClick={() => setSelectedRecommendation(selectedRecommendation === rec?.id ? null : rec?.id)}
                        >
                            <div className="flex items-start space-x-3">
                                <div className={`p-2 rounded-lg bg-${rec?.color}-50 ${getIconColor(rec?.color)}`}>
                                    <Icon name={rec?.icon} size={20} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <h4 className="font-medium text-foreground">{rec?.title}</h4>
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(rec?.priority)}`}>
                                            {rec?.priority} priority
                                        </span>
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-3">{rec?.description}</p>

                                    {selectedRecommendation === rec?.id && (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-border">
                                            <div>
                                                <span className="text-xs font-medium text-muted-foreground">Expected Impact</span>
                                                <p className="text-sm text-foreground">{rec?.impact}</p>
                                            </div>
                                            <div>
                                                <span className="text-xs font-medium text-muted-foreground">Implementation Effort</span>
                                                <p className="text-sm text-foreground">{rec?.effort}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Bottleneck Analysis */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
                <h3 className="text-lg font-semibold text-foreground mb-4">Current Bottlenecks</h3>

                <div className="space-y-3">
                    {bottlenecks?.map((bottleneck) => (
                        <div key={bottleneck?.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                            <div className="flex items-center space-x-3">
                                <Icon name="Clock" size={16} className={getSeverityColor(bottleneck?.severity)} />
                                <div>
                                    <h4 className="font-medium text-foreground">{bottleneck?.process}</h4>
                                    <p className="text-sm text-muted-foreground">
                                        Assigned to: {bottleneck?.agents?.join(', ')}
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-medium text-foreground">{bottleneck?.avgTime}</div>
                                <div className={`text-xs ${getSeverityColor(bottleneck?.severity)}`}>
                                    {bottleneck?.increase}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WorkflowOptimizationPanel;