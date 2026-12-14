import '../../../styles/components/StatCard.css';
import type { ReactNode } from 'react';

interface StatCardProps {
    title: string;
    value: string | number;
    description: string;
    trend: number;
    children?: ReactNode;
    trendDirection: 'up' | 'down';
    trendLabel: string;
    trendStatus: 'positive' | 'negative';
}

function StatCard({ title, value, description , trend, trendDirection,children,  trendLabel, trendStatus}: StatCardProps) {
    return (
    <div className="stat-card">
        <div className="stat-card-header">
        <h3>{title}</h3>
        </div>
        <p className="stat-card-value">{value}</p>
        <div className={`stat-card-trend stat-card-trend-${trendStatus}`}>
            <span className="stat-card-trend-value">{trendDirection === 'up' ? '↑' : '↓'}{trend}%</span>
            <span className="stat-card-trend-label">{trendLabel}</span>
        </div>
        <p className="stat-card-description">{description}</p>
        {children && (
        <div className="stat-card-content">
            {children}
        </div>
        )}
    </div>
    );
}

export default StatCard;
