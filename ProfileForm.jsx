import React, { useState } from 'react';
import api from '../services/api';

const ProfileForm = () => {
    const [formData, setFormData] = useState({
        title: '',
        skills: '',
        portfolio_url: '',
        experience_years: '',
        hourly_rate: ''
    });
    const [status, setStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/freelancers/profile', formData);
            setStatus({ type: 'success', msg: 'Profile updated successfully!' });
        } catch (error) {
            setStatus({
                type: 'error',
                msg: error.response?.data?.error || 'Failed to update profile'
            });
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <form onSubmit={handleSubmit} className="form-container" style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Update Freelancer Profile</h3>
            {status && <div className={`alert alert-${status.type}`} style={{ color: status.type === 'success' ? 'green' : 'red', marginBottom: '1rem' }}>{status.msg}</div>}

            <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label>Professional Title</label>
                <input type="text" name="title" className="form-control" value={formData.title} onChange={handleChange} placeholder="e.g. Senior Machine Learning Engineer" required />
            </div>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label>Skills (comma separated)</label>
                <input type="text" name="skills" className="form-control" value={formData.skills} onChange={handleChange} placeholder="e.g. Python, TensorFlow, React" required />
            </div>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label>Portfolio URL</label>
                <input type="url" name="portfolio_url" className="form-control" value={formData.portfolio_url} onChange={handleChange} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div className="form-group">
                    <label>Years of Experience</label>
                    <input type="number" name="experience_years" className="form-control" value={formData.experience_years} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Hourly Rate ($)</label>
                    <input type="number" name="hourly_rate" className="form-control" value={formData.hourly_rate} onChange={handleChange} required />
                </div>
            </div>

            <button type="submit" className="btn btn-primary">Save Profile</button>
        </form>
    );
};

export default ProfileForm;
