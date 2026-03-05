import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import PostProjectForm from '../components/PostProjectForm';
import ProfileForm from '../components/ProfileForm';
import api from '../services/api';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [projects, setProjects] = useState([]);

    // Fetch active projects if client
    useEffect(() => {
        if (user?.role === 'client') {
            const fetchProjects = async () => {
                try {
                    const { data } = await api.get('/clients/projects');
                    setProjects(data);
                } catch (err) {
                    console.error('Error fetching client projects', err);
                }
            };
            fetchProjects();
        }
    }, [user]);

    if (!user) return <div>Loading...</div>;

    return (
        <div className="container section-padding">
            <h1 className="section-title">Welcome back, {user.name}</h1>
            <p className="section-subtitle">
                {user.role === 'client' ? 'Manage your projects and orders.' : 'Manage your services, profile, and active orders.'}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginTop: '3rem' }}>

                {/* Main Content Area */}
                <div>
                    {user.role === 'client' ? (
                        <>
                            <PostProjectForm />

                            <h3 style={{ marginTop: '3rem', marginBottom: '1.5rem' }}>Your Posted Projects</h3>
                            <div className="projects-list">
                                {projects.length === 0 ? (
                                    <p>You haven't posted any projects yet.</p>
                                ) : (
                                    projects.map(p => (
                                        <div key={p.id} style={{ padding: '1.5rem', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
                                            <h4>{p.title}</h4>
                                            <p style={{ color: 'var(--light-text)', margin: '0.5rem 0' }}>{p.description}</p>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <span className={`badge badge-${p.status}`} style={{ color: 'var(--primary-color)' }}>{p.status}</span>
                                                <small style={{ fontWeight: 'bold' }}>{p.budget}</small>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            <ProfileForm />
                        </>
                    )}
                </div>

                {/* Sidebar Info Area */}
                <div style={{ background: 'var(--bg-color)', padding: '2rem', borderRadius: 'var(--radius-lg)', height: 'min-content' }}>
                    <h3>Quick Stats</h3>
                    <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
                        <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                            <strong>Role:</strong> <span style={{ textTransform: 'capitalize' }}>{user.role}</span>
                        </li>
                        <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                            <strong>Email:</strong> {user.email}
                        </li>
                        <li style={{ padding: '0.5rem 0' }}>
                            <strong>Orders:</strong> View in Orders Tab <br />
                            <a href="/orders" style={{ color: 'var(--primary-color)', fontSize: '0.9rem' }}>Go to Orders</a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
