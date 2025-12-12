import React from 'react';
import Icon from '../../../components/AppIcon';

const FeatureHighlights = () => {
    const features = [
        {
            icon: 'Users',
            title: 'Multi-Agent AI System',
            description: 'Experience distinct AI personas including developers, reviewers, DevOps engineers, and project managers working together seamlessly.',
            benefits: ['Realistic team dynamics', 'Role-specific behaviors', 'Collaborative workflows']
        },
        {
            icon: 'Code',
            title: 'Real-Time Coding Simulation',
            description: 'Watch AI agents write, review, and optimize code with syntax highlighting and live generation display.',
            benefits: ['Live code generation', 'Syntax highlighting', 'Code quality metrics']
        },
        {
            icon: 'GitBranch',
            title: 'Automated Code Review',
            description: 'Observe comprehensive code review processes with comment threading, approval workflows, and quality gates.',
            benefits: ['Comment threading', 'Approval workflows', 'Quality assurance']
        },
        {
            icon: 'Workflow',
            title: 'CI/CD Pipeline Visualization',
            description: 'Monitor complete deployment pipelines with build status indicators, testing phases, and deployment stages.',
            benefits: ['Build monitoring', 'Deployment tracking', 'Pipeline optimization']
        },
        {
            icon: 'BarChart3',
            title: 'Performance Analytics',
            description: 'Access detailed metrics, performance insights, and workflow analysis to optimize development processes.',
            benefits: ['Real-time metrics', 'Performance insights', 'Workflow optimization']
        },
        {
            icon: 'MessageSquare',
            title: 'Inter-Agent Communication',
            description: 'Monitor AI agent interactions, decision-making processes, and collaborative problem-solving in real-time.',
            benefits: ['Decision rationale', 'Team communication', 'Problem-solving logs']
        }
    ];

    const useCases = [
        {
            title: 'Development Managers',
            description: 'Understand AI-assisted workflows and team productivity optimization',
            icon: 'UserCheck'
        },
        {
            title: 'DevOps Professionals',
            description: 'Explore automation possibilities and pipeline optimization strategies',
            icon: 'Settings'
        },
        {
            title: 'Technical Leads',
            description: 'Evaluate AI coding tools and development process improvements',
            icon: 'Target'
        },
        {
            title: 'Enterprise Teams',
            description: 'Design automated development pipelines and assess AI platforms',
            icon: 'Building'
        }
    ];

    return (
        <div className="space-y-8">
            {/* Platform Overview */}
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-3">
                    Experience the Future of AI-Assisted Development
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                    Our comprehensive simulation platform provides an interactive environment where you can observe
                    and manage AI agents performing various IT team roles in realistic development workflows.
                </p>
            </div>
            {/* Key Features */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {features?.map((feature, index) => (
                    <div key={index} className="bg-card border border-border rounded-lg p-6 hover:shadow-elevated transition-all duration-200">
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                <Icon name={feature?.icon} size={24} className="text-primary" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold text-foreground mb-2">{feature?.title}</h3>
                                <p className="text-muted-foreground text-sm mb-3">{feature?.description}</p>
                                <div className="space-y-1">
                                    {feature?.benefits?.map((benefit, benefitIndex) => (
                                        <div key={benefitIndex} className="flex items-center space-x-2">
                                            <Icon name="Check" size={14} className="text-green-600" />
                                            <span className="text-xs text-muted-foreground">{benefit}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {/* Use Cases */}
            <div className="bg-muted/30 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4 text-center">
                    Perfect for Professional Teams
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {useCases?.map((useCase, index) => (
                        <div key={index} className="bg-card border border-border rounded-md p-4">
                            <div className="flex items-start space-x-3">
                                <div className="flex-shrink-0 w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
                                    <Icon name={useCase?.icon} size={16} className="text-secondary" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-foreground text-sm mb-1">{useCase?.title}</h4>
                                    <p className="text-xs text-muted-foreground">{useCase?.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-card border border-border rounded-lg">
                    <div className="text-2xl font-bold text-primary mb-1">50+</div>
                    <div className="text-xs text-muted-foreground">AI Agent Types</div>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-lg">
                    <div className="text-2xl font-bold text-primary mb-1">100+</div>
                    <div className="text-xs text-muted-foreground">Workflow Templates</div>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-lg">
                    <div className="text-2xl font-bold text-primary mb-1">24/7</div>
                    <div className="text-xs text-muted-foreground">Simulation Runtime</div>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-lg">
                    <div className="text-2xl font-bold text-primary mb-1">99.9%</div>
                    <div className="text-xs text-muted-foreground">Platform Uptime</div>
                </div>
            </div>
        </div>
    );
};

export default FeatureHighlights;