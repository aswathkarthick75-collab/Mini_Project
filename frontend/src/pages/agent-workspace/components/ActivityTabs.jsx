import React from 'react';
import { Code, Eye, TestTube, BookOpen, Settings } from 'lucide-react';
import Icon from '../../../components/AppIcon';



const ActivityTabs = ({ activeTab, onTabChange, activities = {} }) => {
    const tabs = [
        {
            id: 'project-setup',
            label: 'Project Setup',
            icon: Settings,
            count: activities?.['project-setup'] || 0,
            description: 'Define project requirements and upload files'
        },
        {
            id: 'coding',
            label: 'Coding',
            icon: Code,
            count: activities?.coding || 0,
            description: 'Live coding session with AI agents'
        },
        {
            id: 'review',
            label: 'Review',
            icon: Eye,
            count: activities?.review || 0,
            description: 'Code review and feedback'
        },
        {
            id: 'testing',
            label: 'Testing',
            icon: TestTube,
            count: activities?.testing || 0,
            description: 'Test execution and results'
        },
        {
            id: 'docs',
            label: 'Docs',
            icon: BookOpen,
            count: activities?.docs || 0,
            description: 'Documentation generation'
        }
    ];

    return (
        <div className="bg-card border border-border rounded-lg p-4 mb-6">
            <div className="flex flex-wrap gap-2">
                {tabs?.map((tab) => {
                    const Icon = tab?.icon;
                    const isActive = activeTab === tab?.id;

                    return (
                        <button
                            key={tab?.id}
                            onClick={() => onTabChange?.(tab?.id)}
                            className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors
                ${isActive
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                                }
              `}
                            title={tab?.description}
                        >
                            {Icon && <Icon className="w-4 h-4" />}
                            {tab?.label}
                            {tab?.count > 0 && (
                                <span className={`
                  inline-flex items-center justify-center w-5 h-5 text-xs font-bold rounded-full
                  ${isActive
                                        ? 'bg-primary-foreground text-primary'
                                        : 'bg-muted text-muted-foreground'
                                    }
                `}>
                                    {tab?.count}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default ActivityTabs;