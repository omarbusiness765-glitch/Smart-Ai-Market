import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <header className="hero section-padding">
                <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexDirection: 'row-reverse' }}>
                    <div style={{ flex: 1 }}>
                        <img src="/src/assets/hero-placeholder.png" alt="AI Workspace" style={{ width: '100%', borderRadius: 'var(--radius-lg)' }} />
                    </div>
                    <div className="hero-content" style={{ flex: 1 }}>
                        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: 1.2, marginBottom: '1.5rem', color: 'var(--text-color)' }}>
                            Hire <span className="gradient-text">AI Experts</span> for Your Business
                        </h1>
                        <p style={{ fontSize: '1.25rem', color: 'var(--light-text)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
                            Smart AI Market connects businesses with top-tier AI freelancers specializing in chatbots, automation, AI agents, and custom machine learning tools.
                        </p>
                        <div className="hero-buttons" style={{ display: 'flex', gap: '1rem' }}>
                            <Link to="/freelancers" className="btn btn-primary" style={{ padding: '0.875rem 2rem', fontSize: '1.1rem' }}>Find AI Experts</Link>
                            <Link to="/register" className="btn btn-outline" style={{ padding: '0.875rem 2rem', fontSize: '1.1rem' }}>Post Your Project</Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* How It Works Layer */}
            <section style={{ background: 'white' }} className="section-padding">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 className="section-title">How It Works</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', textAlign: 'center' }}>
                        <div>
                            <div style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '1rem' }}><i className="fa-solid fa-user-plus"></i></div>
                            <h3>1. Sign Up</h3>
                            <p style={{ color: 'var(--light-text)' }}>Create a free client account to get started.</p>
                        </div>
                        <div>
                            <div style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '1rem' }}><i className="fa-solid fa-bullhorn"></i></div>
                            <h3>2. Post a Project</h3>
                            <p style={{ color: 'var(--light-text)' }}>Describe what you need built and your budget.</p>
                        </div>
                        <div>
                            <div style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '1rem' }}><i className="fa-solid fa-handshake"></i></div>
                            <h3>3. Hire & Build</h3>
                            <p style={{ color: 'var(--light-text)' }}>Review proposals, chat securely, and collaborate to success.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
