import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Marketplace = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const { data } = await api.get('/services');
                setServices(data);
            } catch (err) {
                setError('Failed to load services.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchServices();
    }, []);

    if (loading) return <div className="container section-padding" style={{ textAlign: 'center' }}>Loading Marketplace...</div>;
    if (error) return <div className="container section-padding" style={{ color: 'red', textAlign: 'center' }}>{error}</div>;

    return (
        <div className="container section-padding">
            <h1 className="section-title">AI Service Marketplace</h1>
            <p className="section-subtitle">Discover top-tier AI services ready to deploy for your business.</p>

            <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                {services.length === 0 ? (
                    <p>No services found at the moment.</p>
                ) : (
                    services.map(service => (
                        <div key={service.id} className="service-card" style={{ background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <span className="cat-badge" style={{ background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary-color)', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>{service.category}</span>
                                <span style={{ fontWeight: 'bold', color: 'var(--text-color)', fontSize: '1.25rem' }}>${service.price}</span>
                            </div>
                            <h3>{service.title}</h3>
                            <p style={{ color: 'var(--light-text)', margin: '1rem 0', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{service.description}</p>
                            <hr style={{ border: 'none', borderTop: '1px solid rgba(0,0,0,0.1)', margin: '1rem 0' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                                        {service.freelancer_name?.charAt(0) || 'A'}
                                    </div>
                                    <small style={{ fontWeight: '600' }}>{service.freelancer_name}</small>
                                </div>
                                <button className="btn btn-outline btn-sm">View Details</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Marketplace;
