import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const AuthFooter = () => {
    return (
        <div className="mt-8 space-y-4">
            {/* Registration Link */}
            <div className="text-center p-4 bg-muted/30 rounded-md">
                <p className="text-sm text-muted-foreground mb-3">
                    New to AI DevOps Simulator?
                </p>
                <Link to="/register">
                    <Button variant="outline" fullWidth>
                        Create Account
                    </Button>
                </Link>
            </div>
            {/* Demo Credentials */}
            <div className="bg-accent/10 border border-accent/20 rounded-md p-4">
                <h4 className="text-sm font-medium text-foreground mb-2 flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-2"></span>
                    Demo Credentials
                </h4>
                <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Admin:</span>
                        <span className="text-foreground font-mono">admin@aidevops.com / admin123</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Manager:</span>
                        <span className="text-foreground font-mono">manager@aidevops.com / manager123</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Developer:</span>
                        <span className="text-foreground font-mono">dev@aidevops.com / dev123</span>
                    </div>
                </div>
            </div>
            {/* Footer Links */}
            <div className="text-center space-y-2">
                <div className="flex justify-center space-x-6 text-xs text-muted-foreground">
                    <a href="#" className="hover:text-foreground transition-smooth">Privacy Policy</a>
                    <a href="#" className="hover:text-foreground transition-smooth">Terms of Service</a>
                    <a href="#" className="hover:text-foreground transition-smooth">Support</a>
                </div>
                <p className="text-xs text-muted-foreground">
                    © {new Date()?.getFullYear()} AI DevOps Simulator. All rights reserved.
                </p>
            </div>
        </div>
    );
};

export default AuthFooter;