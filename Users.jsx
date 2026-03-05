import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import DataTable from '../../components/admin/DataTable';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionStatus, setActionStatus] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const { data } = await api.get('/admin/users');
            setUsers(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;

        try {
            await api.delete(`/admin/users/${id}`);
            setActionStatus({ type: 'success', text: 'User successfully deleted.' });
            fetchUsers();
        } catch (err) {
            setActionStatus({ type: 'error', text: 'Failed to delete user.' });
        }
    };

    const handleRoleChange = async (id, currentRole) => {
        const newRole = currentRole === 'admin' ? 'client' : 'admin';
        try {
            await api.patch(`/admin/users/${id}/role`, { role: newRole });
            setActionStatus({ type: 'success', text: `Role updated to ${newRole}.` });
            fetchUsers();
        } catch (err) {
            setActionStatus({ type: 'error', text: 'Failed to update role.' });
        }
    };

    const columns = [
        { key: 'id', label: 'ID', render: (row) => `#${row.id}` },
        {
            key: 'name',
            label: 'User Info',
            render: (row) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {row.name.charAt(0)}
                    </div>
                    <div>
                        <div style={{ fontWeight: '600' }}>{row.name}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--light-text)' }}>{row.email}</div>
                    </div>
                </div>
            )
        },
        {
            key: 'role',
            label: 'Role',
            render: (row) => (
                <span className={`badge badge-${row.role === 'admin' ? 'completed' : 'pending'}`} style={{ textTransform: 'capitalize' }}>
                    {row.role}
                </span>
            )
        },
        {
            key: 'created_at',
            label: 'Joined',
            render: (row) => new Date(row.created_at).toLocaleDateString()
        }
    ];

    const actions = [
        ({ row }) => (
            <button
                onClick={() => handleRoleChange(row.id, row.role)}
                className="btn btn-outline btn-sm"
                title="Toggle Admin Role"
            >
                <i className="fa-solid fa-user-shield"></i>
            </button>
        ),
        ({ row }) => (
            <button
                onClick={() => handleDelete(row.id)}
                className="btn btn-outline btn-sm"
                style={{ color: '#EF4444', borderColor: '#EF4444' }}
                title="Delete User"
            >
                <i className="fa-solid fa-trash"></i>
            </button>
        )
    ];

    if (loading) return <div>Loading users...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', margin: 0 }}>System Users</h1>
                    <p style={{ color: 'var(--light-text)', margin: '0.5rem 0 0 0' }}>Manage all registered clients, freelancers, and admins.</p>
                </div>
                <button className="btn btn-primary"><i className="fa-solid fa-user-plus"></i> Add User</button>
            </div>

            {actionStatus && (
                <div className={`alert alert-${actionStatus.type}`} style={{ color: actionStatus.type === 'success' ? '#10B981' : '#EF4444', marginBottom: '1rem', padding: '1rem', background: 'white', borderRadius: '8px', borderLeft: `4px solid ${actionStatus.type === 'success' ? '#10B981' : '#EF4444'}` }}>
                    {actionStatus.text}
                </div>
            )}

            <DataTable columns={columns} data={users} actions={actions} />
        </div>
    );
};

export default Users;
