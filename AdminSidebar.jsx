import React from 'react';
import { NavLink } from 'react-router-dom';

const AdminSidebar = () => {
    const navItems = [
        { name: 'Dashboard', path: '/admin', icon: 'fa-chart-pie' },
        { name: 'Users', path: '/admin/users', icon: 'fa-users' },
        { name: 'Freelancers', path: '/admin/freelancers', icon: 'fa-user-tie' },
        { name: 'Projects', path: '/admin/projects', icon: 'fa-briefcase' },
        { name: 'Orders', path: '/admin/orders', icon: 'fa-shopping-cart' },
        { name: 'Messages', path: '/admin/messages', icon: 'fa-comments' },
        { name: 'Reviews', path: '/admin/reviews', icon: 'fa-star' },
        { name: 'Payments', path: '/admin/payments', icon: 'fa-credit-card' },
        { name: 'Analytics', path: '/admin/analytics', icon: 'fa-chart-line' },
        { name: 'Settings', path: '/admin/settings', icon: 'fa-cog' }
    ];

    return (
        <aside style={{
            width: '260px',
            background: 'white',
            borderRight: '1px solid rgba(0,0,0,0.1)',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: 'var(--shadow-sm)'
        }}>
            <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                <i className="fa-solid fa-robot" style={{ color: 'var(--primary-color)', fontSize: '1.5rem' }}></i>
                <span style={{ fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--text-color)' }}>SmartAdmin</span>
            </div>

            <nav style={{ flex: 1, padding: '1rem 0', overflowY: 'auto' }}>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                    {navItems.map((item, index) => (
                        <li key={index}>
                            <NavLink
                                to={item.path}
                                end={item.path === '/admin'} // Ensure exact match for root
                                style={({ isActive }) => ({
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '0.875rem 1.5rem',
                                    textDecoration: 'none',
                                    color: isActive ? 'var(--primary-color)' : 'var(--light-text)',
                                    background: isActive ? 'rgba(79, 70, 229, 0.05)' : 'transparent',
                                    borderRight: isActive ? '3px solid var(--primary-color)' : '3px solid transparent',
                                    fontWeight: isActive ? '600' : '500',
                                    transition: 'all 0.2s ease'
                                })}
                            >
                                <i className={`fa-solid ${item.icon}`} style={{ width: '20px', textAlign: 'center' }}></i>
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

export default AdminSidebar;
