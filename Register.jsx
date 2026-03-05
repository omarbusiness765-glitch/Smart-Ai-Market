import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'client' // default role
    });
    const [error, setError] = useState('');

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await register(formData);
            navigate('/dashboard'); // Connect to dashboard post registration
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
        }
    };

    return (
        <div className="section-padding container">
            <div style={{ maxWidth: '450px', margin: '0 auto', background: 'var(--card-bg)', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
                <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Create an Account</h2>
                {error && <div className="alert alert-error" style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

                <form onSubmit={handleSubmit} className="form-container">
                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                        <label>Full Name</label>
                        <input type="text" name="name" className="form-control" onChange={handleChange} required />
                    </div>
                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                        <label>Email</label>
                        <input type="email" name="email" className="form-control" onChange={handleChange} required />
                    </div>
                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                        <label>Password</label>
                        <input type="password" name="password" className="form-control" onChange={handleChange} required minLength="6" />
                    </div>
                    <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                        <label>I want to:</label>
                        <select name="role" className="form-control" onChange={handleChange} value={formData.role}>
                            <option value="client">Hire AI Experts (Client)</option>
                            <option value="freelancer">Work as an AI Expert (Freelancer)</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Register</button>
                </form>

                <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)' }}>Login here</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
