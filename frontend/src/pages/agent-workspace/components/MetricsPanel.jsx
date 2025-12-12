import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsPanel = ({ metrics }) => {
    const metricCards = [
        {
            title: 'Code Quality',
            value: metrics?.codeQuality,
            unit: '/10',
            icon: 'Star',
            color: 'text-success',
            bgColor: 'bg-success/10'
        },
        {
            title: 'Lines Written',
            value: metrics?.linesWritten,
            unit: '',
            icon: 'Code',
            color: 'text-primary',
            bgColor: 'bg-primary/10'
        },
        {
            title: 'Tests Passed',
            value: metrics?.testsPassed,
            unit: `/${metrics?.totalTests}`,
            icon: 'CheckCircle',
            color: 'text-success',
            bgColor: 'bg-success/10'
        },
        {
            title: 'Tech Debt',
            value: metrics?.techDebt,
            unit: 'hrs',
            icon: 'AlertTriangle',
            color: 'text-warning',
            bgColor: 'bg-warning/10'
        }
    ];

    return (
        <div className="bg-card border border-border rounded-lg">
            <div className="p-4 border-b border-border">
                <h3 className="text-lg font-semibold text-foreground flex items-center">
                    <Icon name="BarChart3" size={20} className="mr-2" />
                    Performance Metrics
                </h3>
            </div>
            <div className="p-4">
                <div className="grid grid-cols-2 gap-4">
                    {metricCards?.map((metric, index) => (
                        <div key={index} className="p-3 rounded-lg border border-border">
                            <div className="flex items-center justify-between mb-2">
                                <div className={`w-8 h-8 rounded-lg ${metric?.bgColor} flex items-center justify-center`}>
                                    <Icon name={metric?.icon} size={16} className={metric?.color} />
                                </div>
                            </div>
                            <div className="text-2xl font-bold text-foreground">
                                {metric?.value}
                                <span className="text-sm text-muted-foreground">{metric?.unit}</span>
                            </div>
                            <div className="text-sm text-muted-foreground">{metric?.title}</div>
                        </div>
                    ))}
                </div>

                <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Overall Productivity</span>
                        <span className="text-sm text-muted-foreground">{metrics?.productivity}%</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div
                            className="h-full bg-primary transition-all duration-300"
                            style={{ width: `${metrics?.productivity}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MetricsPanel;