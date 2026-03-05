import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import DataTable from '../../components/admin/DataTable';

const AdminFreelancers = () => {
    const [freelancers, setFreelancers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchFreelancers();
    }, []);

    const fetchFreelancers = async () => {
        try {
            const { data } = await api.get('/admin/freelancers');
            setFreelancers(data);
        } catch (err) {
            setError('Failed to fetch freelancer directory.');
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (id) => {
        try {
            await api.patch(`/admin/freelancers/${id}/approve`);
            fetchFreelancers(); // Refresh UI to show 'approved' state
        } catch (err) {
            setError('Failed to approve freelancer.');
        }
    };

    const columns = [
        { key: 'id', label: 'FL ID', render: (row) => `#FL-${row.id}` },
        {
            key: 'identity',
            label: 'Freelancer Identity',
            render: (row) => (
                <div>
                    <div style={{ fontWeight: '600' }}>{row.name}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--light-text)' }}>{row.email}</div>
                </div>
            )
        },
        {
            key: 'title',
            label: 'Service Title',
            render: (row) => row.title
        },
        {
            key: 'hourly_rate',
            label: 'Rate',
            render: (row) => <span style={{ fontWeight: '600', color: 'var(--primary-color)' }}>${row.hourly_rate}/hr</span>
        },
        {
            key: 'status',
            label: 'Verification Status',
            // Displaying a strict mock status if the column doesn't natively exist yet, 
            // relying on database fallback logic, but triggering API natively.
            render: (row) => (
                <span className={`badge ${row.status === 'approved' ? 'badge-completed' : 'badge-pending'}`} style={{ textTransform: 'capitalize' }}>
                    {row.status || 'pending'}
                </span>
            )
        }
    ];

    const actions = [
        ({ row }) => (
            row.status !== 'approved' && (
                <button
                    onClick={() => handleApprove(row.id)}
                    className="btn btn-outline btn-sm"
                    style={{ color: '#10B981', borderColor: '#10B981' }}
                    title="Verify / Approve Freelancer"
                >
                    <i className="fa-solid fa-check-circle"></i> Approve
                </button>
            )
        )
    ];

    if (loading) {
        return (
            <div>
                <h1 style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Freelancer Directory</h1>
                <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ height: '30px', background: '#f1f5f9', borderRadius: '4px', marginBottom: '1rem', width: '40%' }}></div>
                    <div style={{ height: '50px', background: '#f1f5f9', borderRadius: '4px', marginBottom: '1rem' }}></div>
                    <div style={{ height: '50px', background: '#f1f5f9', borderRadius: '4px', marginBottom: '1rem' }}></div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', margin: 0 }}>Freelancer Verification</h1>
                    <p style={{ color: 'var(--light-text)', margin: '0.5rem 0 0 0' }}>Review and approve freelancer applications for marketplace trading.</p>
                </div>
            </div>

            {error && (
                <div className="alert alert-error" style={{ background: '#FEE2E2', color: '#EF4444', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', borderLeft: '4px solid #EF4444' }}>
                    <i className="fa-solid fa-circle-exclamation mr-2"></i> {error}
                </div>
            )}

            <DataTable columns={columns} data={freelancers} actions={actions} />
        </div>
    );
};

export default AdminFreelancers;
