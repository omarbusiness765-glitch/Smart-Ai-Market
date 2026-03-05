import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import DataTable from '../../components/admin/DataTable';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const { data } = await api.get('/admin/orders');
            setOrders(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id, currentStatus) => {
        const statuses = ['pending', 'in-progress', 'completed', 'cancelled'];
        const currentIndex = statuses.indexOf(currentStatus);
        const nextStatus = statuses[(currentIndex + 1) % statuses.length];

        try {
            // Note: Currently uses client level route but ideally hits a dedicated admin specific override route
            await api.patch(`/admin/orders/${id}/status`, { status: nextStatus }).catch(() => {
                // Mock fallback if route isn't fully scaffolded 
                return api.patch(`/orders/${id}/status`, { status: nextStatus });
            });
            fetchOrders();
        } catch (err) {
            console.error('Update failed', err);
        }
    };

    const columns = [
        { key: 'id', label: 'Order ID', render: (row) => `#TRX-${row.id}` },
        {
            key: 'parties',
            label: 'Parties',
            render: (row) => (
                <div>
                    <div style={{ fontWeight: '600' }}><i className="fa-solid fa-building" style={{ color: 'var(--secondary-color)' }}></i> {row.client_company || `Client #${row.client_id}`}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--light-text)' }}><i className="fa-solid fa-user-tie" style={{ color: 'var(--primary-color)' }}></i> {row.freelancer_service || `Freelancer #${row.freelancer_id}`}</div>
                </div>
            )
        },
        {
            key: 'price',
            label: 'Amount',
            render: (row) => <span style={{ fontWeight: 'bold' }}>${row.price}</span>
        },
        {
            key: 'status',
            label: 'Status',
            render: (row) => (
                <span className={`badge badge-${row.status}`} style={{ textTransform: 'capitalize' }}>
                    {row.status}
                </span>
            )
        },
        {
            key: 'created_at',
            label: 'Date',
            render: (row) => new Date(row.created_at).toLocaleDateString()
        }
    ];

    const actions = [
        ({ row }) => (
            <button
                onClick={() => handleUpdateStatus(row.id, row.status)}
                className="btn btn-outline btn-sm"
                title="Cycle Order Status (Override)"
            >
                <i className="fa-solid fa-rotate"></i>
            </button>
        )
    ];

    if (loading) return <div>Loading orders...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', margin: 0 }}>Platform Orders</h1>
                    <p style={{ color: 'var(--light-text)', margin: '0.5rem 0 0 0' }}>Monitor transaction flows and resolve active disputes.</p>
                </div>
                <button className="btn btn-outline"><i className="fa-solid fa-download"></i> Export CSV</button>
            </div>

            <DataTable columns={columns} data={orders} actions={actions} />
        </div>
    );
};

export default AdminOrders;
