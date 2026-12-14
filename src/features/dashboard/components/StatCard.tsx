import '../../../styles/components/StatCard.css';
import type { ReactNode } from 'react';

interface StatCardProps {
    title: string;
    value: string | number;
    description: string;
    icon: ReactNode;
    variant: 'green' | 'purple' | 'blue' | 'orange';
    trend: number;
    trendDirection: 'up' | 'down';
    trendLabel: string;
    trendStatus: 'positive' | 'negative';
}

function StatCard({ title, value, description ,icon, variant, trend, trendDirection, trendLabel, trendStatus}: StatCardProps) {
    return (
    <div className={`stat-card stat-card-${variant}`}>
        <div className="stat-card-header">
        <div className="stat-card-icon">{icon}</div>
        <h3>{title}</h3>
        </div>
        <p className="stat-card-value">{value}</p>
        <div className={`stat-card-trend stat-card-trend-${trendStatus}`}>
            <span className="stat-card-trend-value">{trendDirection === 'up' ? '↑' : '↓'}{trend}%</span>
            <span className="stat-card-trend-label">{trendLabel}</span>
        </div>
        <p className="stat-card-description">{description}</p>
    </div>
    );
}

export default StatCard;
