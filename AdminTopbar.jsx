import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminTopbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header style={{
            background: 'white',
            height: '70px',
            borderBottom: '1px solid rgba(0,0,0,0.1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 2rem',
            boxShadow: 'var(--shadow-sm)'
        }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                <div style={{ position: 'relative', width: '300px' }}>
                    <i className="fa-solid fa-search" style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', color: 'var(--light-text)' }}></i>
                    <input type="text" placeholder="Search orders, users..." className="form-control" style={{ paddingLeft: '35px', borderRadius: '20px' }} />
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ position: 'relative', cursor: 'pointer', color: 'var(--light-text)' }}>
                    <i className="fa-regular fa-bell" style={{ fontSize: '1.25rem' }}></i>
                    <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'red', color: 'white', fontSize: '0.65rem', width: '15px', height: '15px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>3</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '1px solid rgba(0,0,0,0.1)', paddingLeft: '1.5rem' }}>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 'bold', fontSize: '0.9rem', color: 'var(--text-color)' }}>{user?.name || 'Administrator'}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--light-text)' }}>Admin Role</div>
                    </div>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {user?.name?.charAt(0) || 'A'}
                    </div>
                    <button onClick={handleLogout} className="btn btn-outline btn-sm" style={{ padding: '0.4rem 0.8rem', marginLeft: '0.5rem' }}>Logout</button>
                </div>
            </div>
        </header>
    );
};

export default AdminTopbar;
