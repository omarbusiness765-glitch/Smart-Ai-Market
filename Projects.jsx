import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import DataTable from '../../components/admin/DataTable';

const AdminProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const { data } = await api.get('/admin/projects');
            setProjects(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this project?')) return;
        try {
            await api.delete(`/admin/projects/${id}`);
            fetchProjects();
        } catch (err) {
            console.error('Failed to delete project', err);
        }
    };

    const columns = [
        { key: 'id', label: 'ID', render: (row) => `#PRJ-${row.id}` },
        {
            key: 'title',
            label: 'Project Title',
            render: (row) => (
                <div style={{ fontWeight: '600', color: 'var(--primary-color)' }}>
                    {row.title}
                </div>
            )
        },
        {
            key: 'client',
            label: 'Client / Company',
            render: (row) => (
                <div>
                    <div>{row.client_name}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--light-text)' }}>{row.company_name}</div>
                </div>
            )
        },
        { key: 'budget', label: 'Budget' },
        {
            key: 'status',
            label: 'Status',
            render: (row) => (
                <span className={`badge badge-${row.status}`}>
                    {row.status}
                </span>
            )
        },
        {
            key: 'created_at',
            label: 'Posted On',
            render: (row) => new Date(row.created_at).toLocaleDateString()
        }
    ];

    const actions = [
        ({ row }) => (
            <button
                className="btn btn-outline btn-sm"
                title="Edit Project"
            >
                <i className="fa-solid fa-edit"></i>
            </button>
        ),
        ({ row }) => (
            <button
                onClick={() => handleDelete(row.id)}
                className="btn btn-outline btn-sm"
                style={{ color: '#EF4444', borderColor: '#EF4444' }}
                title="Delete Project"
            >
                <i className="fa-solid fa-trash"></i>
            </button>
        )
    ];

    if (loading) return <div>Loading projects...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', margin: 0 }}>Project Management</h1>
                    <p style={{ color: 'var(--light-text)', margin: '0.5rem 0 0 0' }}>Oversee and moderate all client project postings.</p>
                </div>
            </div>

            <DataTable columns={columns} data={projects} actions={actions} />
        </div>
    );
};

export default AdminProjects;
