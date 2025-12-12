import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const WelcomeHeader = () => {
    return (
        <div className="text-center mb-8">
            {/* Logo */}
            <Link to="/simulation-dashboard" className="inline-flex items-center space-x-3 mb-6">
                <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-xl shadow-elevated">
                    <Icon name="Cpu" size={24} color="white" />
                </div>
                <div className="text-left">
                    <h1 className="text-2xl font-semibold text-foreground">AI DevOps Simulator</h1>
                    <p className="text-sm text-muted-foreground">Multi-Agent Development Platform</p>
                </div>
            </Link>

            {/* Welcome Message */}
            <div className="space-y-2">
                <h2 className="text-xl font-semibold text-foreground">Welcome back</h2>
                <p className="text-muted-foreground">
                    Sign in to access your AI development simulation environment
                </p>
            </div>
        </div>
    );
};

export default WelcomeHeader;