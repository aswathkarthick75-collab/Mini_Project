import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
    const trustBadges = [
        {
            icon: 'Shield',
            title: 'SSL Secured',
            description: 'Your data is encrypted and secure'
        },
        {
            icon: 'Lock',
            title: 'GDPR Compliant',
            description: 'Full data protection compliance'
        },
        {
            icon: 'CheckCircle',
            title: 'SOC 2 Certified',
            description: 'Enterprise-grade security standards'
        },
        {
            icon: 'Globe',
            title: 'ISO 27001',
            description: 'International security certification'
        }
    ];

    const securityFeatures = [
        'End-to-end encryption for all data transmission',
        'Regular security audits and penetration testing',
        'Multi-factor authentication support',
        'Automated backup and disaster recovery',
        'Role-based access control and permissions',
        'Real-time security monitoring and alerts'
    ];

    return (
        <div className="space-y-8">
            {/* Trust Badges */}
            <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                    <Icon name="Shield" size={20} className="mr-2 text-primary" />
                    Security & Compliance
                </h3>

                <div className="grid grid-cols-2 gap-4">
                    {trustBadges?.map((badge, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-md">
                            <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                <Icon name={badge?.icon} size={16} className="text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-foreground">{badge?.title}</p>
                                <p className="text-xs text-muted-foreground mt-1">{badge?.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Security Features */}
            <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                    <Icon name="Lock" size={20} className="mr-2 text-primary" />
                    Enterprise Security Features
                </h3>

                <div className="space-y-3">
                    {securityFeatures?.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-3">
                            <Icon name="Check" size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                    ))}
                </div>
            </div>
            {/* Data Protection Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                    <Icon name="Info" size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <h4 className="text-sm font-medium text-blue-900 mb-1">Data Protection Commitment</h4>
                        <p className="text-sm text-blue-700">
                            We are committed to protecting your privacy and ensuring the security of your data.
                            All information is processed in accordance with international data protection regulations
                            and industry best practices.
                        </p>
                    </div>
                </div>
            </div>
            {/* Contact Information */}
            <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">
                    Questions about security or compliance?
                </p>
                <div className="flex items-center justify-center space-x-4 text-sm">
                    <a
                        href="mailto:security@aidevopssimulator.com"
                        className="text-primary hover:text-primary/80 transition-colors flex items-center"
                    >
                        <Icon name="Mail" size={14} className="mr-1" />
                        security@aidevopssimulator.com
                    </a>
                    <span className="text-muted-foreground">|</span>
                    <a
                        href="tel:+1-800-555-0123"
                        className="text-primary hover:text-primary/80 transition-colors flex items-center"
                    >
                        <Icon name="Phone" size={14} className="mr-1" />
                        +1 (800) 555-0123
                    </a>
                </div>
            </div>
        </div>
    );
};

export default TrustSignals;