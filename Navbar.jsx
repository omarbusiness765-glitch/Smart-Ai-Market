import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar" style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 2rem', background: 'var(--bg-color)', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
            <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-color)', textDecoration: 'none' }}>
                <i className="fa-solid fa-robot" style={{ color: 'var(--primary-color)', marginRight: '8px' }}></i>
                Smart AI Market
            </Link>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-color)' }}>Home</Link>
                <Link to="/marketplace" style={{ textDecoration: 'none', color: 'var(--text-color)' }}>Marketplace</Link>
                <Link to="/freelancers" style={{ textDecoration: 'none', color: 'var(--text-color)' }}>Freelancers</Link>

                {user ? (
                    <>
                        <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--text-color)' }}>Dashboard</Link>
                        <Link to="/messages" style={{ textDecoration: 'none', color: 'var(--text-color)' }}>Messages</Link>
                        <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={{ textDecoration: 'none', color: 'var(--text-color)' }}>Login</Link>
                        <Link to="/register" className="btn btn-primary btn-sm">Join Now</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
