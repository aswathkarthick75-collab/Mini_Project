import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
    const location = useLocation();
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navigationItems = [
        { label: 'Dashboard', path: '/simulation-dashboard', icon: 'BarChart3' },
        { label: 'Agents', path: '/agent-workspace', icon: 'Users' },
        { label: 'Projects', path: '/project-management-hub', icon: 'FolderOpen' },
        { label: 'Analytics', path: '/team-analytics', icon: 'TrendingUp' }
    ];

    const isActivePath = (path) => location?.pathname === path;

    const handleUserMenuToggle = () => {
        setIsUserMenuOpen(!isUserMenuOpen);
    };

    const handleMobileMenuToggle = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const handleLogout = () => {
        // Logout logic here
        console.log('Logout clicked');
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-subtle">
            <div className="flex items-center justify-between h-16 px-4 lg:px-6">
                {/* Logo */}
                <Link to="/simulation-dashboard" className="flex items-center space-x-2">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-md">
                        <Icon name="Cpu" size={20} color="white" />
                    </div>
                    <span className="text-xl font-semibold text-foreground">AI DevOps Simulator</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-1">
                    {navigationItems?.map((item) => (
                        <Link
                            key={item?.path}
                            to={item?.path}
                            className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${isActivePath(item?.path)
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                }`}
                        >
                            <Icon name={item?.icon} size={16} />
                            <span>{item?.label}</span>
                        </Link>
                    ))}
                </nav>

                {/* Right Side Actions */}
                <div className="flex items-center space-x-3">
                    {/* Simulation Status Indicator */}
                    <div className="hidden sm:flex items-center space-x-2 px-3 py-1 bg-success/10 text-success rounded-full text-sm">
                        <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                        <span>Active</span>
                    </div>

                    {/* User Menu */}
                    <div className="relative">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleUserMenuToggle}
                            className="flex items-center space-x-2"
                        >
                            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                                <Icon name="User" size={16} />
                            </div>
                            <Icon name="ChevronDown" size={14} />
                        </Button>

                        {isUserMenuOpen && (
                            <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-elevated z-50">
                                <div className="py-1">
                                    <div className="px-3 py-2 text-sm text-muted-foreground border-b border-border">
                                        <div className="font-medium text-foreground">John Doe</div>
                                        <div>john.doe@company.com</div>
                                    </div>
                                    <Link
                                        to="/profile"
                                        className="flex items-center space-x-2 px-3 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
                                    >
                                        <Icon name="Settings" size={16} />
                                        <span>Settings</span>
                                    </Link>
                                    <Link
                                        to="/help"
                                        className="flex items-center space-x-2 px-3 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
                                    >
                                        <Icon name="HelpCircle" size={16} />
                                        <span>Help</span>
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
                                    >
                                        <Icon name="LogOut" size={16} />
                                        <span>Sign out</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleMobileMenuToggle}
                        className="md:hidden"
                    >
                        <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
                    </Button>
                </div>
            </div>
            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-card border-t border-border">
                    <nav className="px-4 py-2 space-y-1">
                        {navigationItems?.map((item) => (
                            <Link
                                key={item?.path}
                                to={item?.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium transition-smooth ${isActivePath(item?.path)
                                        ? 'bg-primary text-primary-foreground'
                                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                    }`}
                            >
                                <Icon name={item?.icon} size={18} />
                                <span>{item?.label}</span>
                            </Link>
                        ))}
                        <div className="flex items-center space-x-3 px-3 py-3 border-t border-border mt-2 pt-3">
                            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                            <span className="text-sm text-success">Simulation Active</span>
                        </div>
                    </nav>
                </div>
            )}
            {/* Overlay for mobile menu */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/20 z-40 md:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}
            {/* Overlay for user menu */}
            {isUserMenuOpen && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsUserMenuOpen(false)}
                />
            )}
        </header>
    );
};

export default Header;