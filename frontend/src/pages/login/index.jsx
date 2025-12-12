import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import WelcomeHeader from './components/WelcomeHeader';
import LoginForm from './components/LoginForm';
import SecurityBadges from './components/SecurityBadges';
import AuthFooter from './components/AuthFooter';

const Login = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is already authenticated
        const isAuthenticated = localStorage.getItem('isAuthenticated');
        if (isAuthenticated === 'true') {
            navigate('/simulation-dashboard');
        }
    }, [navigate]);

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="w-full max-w-lg">
                <div className="bg-card border border-border rounded-xl shadow-elevated p-8">
                    <WelcomeHeader />
                    <LoginForm />
                    <SecurityBadges />
                    <AuthFooter />
                </div>
            </div>

            {/* Background Pattern */}
            <div className="fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>
            </div>
        </div>
    );
};

export default Login;