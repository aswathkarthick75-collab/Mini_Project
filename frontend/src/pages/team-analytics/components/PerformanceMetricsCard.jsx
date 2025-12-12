import React from 'react';
import Icon from '../../../components/AppIcon';

const PerformanceMetricsCard = ({ title, value, change, changeType, icon, color = "blue" }) => {
    const getColorClasses = (color) => {
        const colors = {
            blue: 'bg-blue-50 text-blue-600 border-blue-200',
            green: 'bg-green-50 text-green-600 border-green-200',
            orange: 'bg-orange-50 text-orange-600 border-orange-200',
            purple: 'bg-purple-50 text-purple-600 border-purple-200',
            red: 'bg-red-50 text-red-600 border-red-200'
        };
        return colors?.[color] || colors?.blue;
    };

    const getChangeColor = (type) => {
        return type === 'positive' ? 'text-green-600' : type === 'negative' ? 'text-red-600' : 'text-gray-600';
    };

    return (
        <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${getColorClasses(color)}`}>
                    <Icon name={icon} size={24} />
                </div>
                {change && (
                    <div className={`flex items-center space-x-1 ${getChangeColor(changeType)}`}>
                        <Icon
                            name={changeType === 'positive' ? 'TrendingUp' : changeType === 'negative' ? 'TrendingDown' : 'Minus'}
                            size={16}
                        />
                        <span className="text-sm font-medium">{change}</span>
                    </div>
                )}
            </div>
            <div>
                <h3 className="text-2xl font-bold text-foreground mb-1">{value}</h3>
                <p className="text-sm text-muted-foreground">{title}</p>
            </div>
        </div>
    );
};

export default PerformanceMetricsCard;