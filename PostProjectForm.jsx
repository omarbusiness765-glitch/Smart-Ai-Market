import React, { useState } from 'react';
import api from '../services/api';

const PostProjectForm = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        budget: ''
    });
    const [status, setStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Note: Our Node backend Client Model expects explicit explicit creation of a Client profile 
            // first, or for simplicity in this demo, it accepts `clientId: 1` as a mock.
            // Let's assume the extended Auth backend reads from generic req.user.

            const userStr = localStorage.getItem('user') || '{}';
            const user = JSON.parse(userStr);

            const payload = { ...formData, clientId: user?.id || 1 }; // Mock fallback for demo

            await api.post('/clients/projects', payload);
            setStatus({ type: 'success', msg: 'Project posted successfully!' });
            setFormData({ title: '', description: '', budget: '' });
        } catch (error) {
            setStatus({
                type: 'error',
                msg: error.response?.data?.error || 'Failed to post project'
            });
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <form onSubmit={handleSubmit} className="form-container" style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Post a New Project</h3>
            {status && <div className={`alert alert-${status.type}`} style={{ color: status.type === 'success' ? 'green' : 'red', marginBottom: '1rem' }}>{status.msg}</div>}

            <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label>Project Title</label>
                <input type="text" name="title" className="form-control" value={formData.title} onChange={handleChange} required />
            </div>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label>Project Description</label>
                <textarea name="description" className="form-control" value={formData.description} onChange={handleChange} rows="4" required />
            </div>
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label>Budget</label>
                <select name="budget" className="form-control" value={formData.budget} onChange={handleChange} required>
                    <option value="">Select a budget...</option>
                    <option value="Less than $500">Less than $500</option>
                    <option value="$500 - $1000">$500 - $1,000</option>
                    <option value="$1000 - $5000">$1,000 - $5,000</option>
                    <option value="$5000+">$5,000+</option>
                </select>
            </div>
            <button type="submit" className="btn btn-primary">Post Project</button>
        </form>
    );
};

export default PostProjectForm;
