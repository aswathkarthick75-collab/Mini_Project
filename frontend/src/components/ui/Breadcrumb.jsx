import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = ({ items = [] }) => {
    const location = useLocation();

    // Auto-generate breadcrumbs if no items provided
    const generateBreadcrumbs = () => {
        const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
        const breadcrumbs = [{ label: 'Dashboard', path: '/simulation-dashboard' }];

        const pathMap = {
            'simulation-dashboard': 'Dashboard',
            'agent-workspace': 'Agent Workspace',
            'project-management-hub': 'Project Management',
            'team-analytics': 'Team Analytics'
        };

        pathSegments?.forEach((segment, index) => {
            const path = '/' + pathSegments?.slice(0, index + 1)?.join('/');
            const label = pathMap?.[segment] || segment?.replace(/-/g, ' ')?.replace(/\b\w/g, l => l?.toUpperCase());

            if (path !== '/simulation-dashboard') {
                breadcrumbs?.push({ label, path });
            }
        });

        return breadcrumbs;
    };

    const breadcrumbItems = items?.length > 0 ? items : generateBreadcrumbs();

    if (breadcrumbItems?.length <= 1) {
        return null;
    }

    return (
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
            {breadcrumbItems?.map((item, index) => (
                <React.Fragment key={item?.path || index}>
                    {index > 0 && (
                        <Icon name="ChevronRight" size={14} className="text-muted-foreground/60" />
                    )}
                    {index === breadcrumbItems?.length - 1 ? (
                        <span className="text-foreground font-medium">{item?.label}</span>
                    ) : (
                        <Link
                            to={item?.path}
                            className="hover:text-foreground transition-smooth"
                        >
                            {item?.label}
                        </Link>
                    )}
                </React.Fragment>
            ))}
        </nav>
    );
};

export default Breadcrumb;