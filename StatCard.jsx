import React from 'react';

const StatCard = ({ title, value, icon, trend, colorClass = "primary" }) => {
    // Determine color based on requested SaaS palette
    const colors = {
        primary: { bg: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary-color)' },
        secondary: { bg: 'rgba(6, 182, 212, 0.1)', color: 'var(--secondary-color)' },
        success: { bg: 'rgba(16, 185, 129, 0.1)', color: '#10B981' },
        warning: { bg: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B' }
    };

    const scheme = colors[colorClass] || colors.primary;

    return (
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h4 style={{ color: 'var(--light-text)', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        {title}
                    </h4>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-color)' }}>
                        {value}
                    </div>
                </div>
                <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: scheme.bg, color: scheme.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                    <i className={`fa-solid ${icon}`}></i>
                </div>
            </div>
            {trend && (
                <div style={{ marginTop: '1rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: trend >= 0 ? '#10B981' : '#EF4444' }}>
                    <i className={`fa-solid ${trend >= 0 ? 'fa-arrow-up' : 'fa-arrow-down'}`}></i>
                    <span>{Math.abs(trend)}% from last month</span>
                </div>
            )}
        </div>
    );
};

export default StatCard;
