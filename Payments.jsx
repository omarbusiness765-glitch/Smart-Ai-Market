import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import DataTable from '../../components/admin/DataTable';

const AdminPayments = () => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchPayments();
    }, []);

    const fetchPayments = async () => {
        try {
            const { data } = await api.get('/admin/payments');
            setPayments(data);
        } catch (err) {
            setError('Failed to fetch payment ledger.');
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        { key: 'payment_id', label: 'Transaction ID', render: (row) => `#TRX-${row.payment_id}` },
        {
            key: 'client_id',
            label: 'Paid By Client',
            render: (row) => `Client ID #${row.client_id}`
        },
        {
            key: 'freelancer_id',
            label: 'Payout To',
            render: (row) => `Freelancer ID #${row.freelancer_id}`
        },
        {
            key: 'amount',
            label: 'Amount Settled',
            render: (row) => <span style={{ fontWeight: 'bold', color: '#10B981' }}>${row.amount}</span>
        },
        {
            key: 'status',
            label: 'State',
            render: (row) => (
                <span className={`badge badge-completed`} style={{ textTransform: 'capitalize' }}>
                    {row.status}
                </span>
            )
        },
        {
            key: 'payment_date',
            label: 'Settled On',
            render: (row) => new Date(row.payment_date).toLocaleString()
        }
    ];

    if (loading) {
        return (
            <div>
                <h1 style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Transactions & Payments</h1>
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
                    <h1 style={{ fontSize: '1.8rem', margin: 0 }}>Transactions & Payments</h1>
                    <p style={{ color: 'var(--light-text)', margin: '0.5rem 0 0 0' }}>Financial ledger of all completed platform contracts.</p>
                </div>
                <button className="btn btn-outline"><i className="fa-solid fa-file-export"></i> Export Ledger</button>
            </div>

            {error && (
                <div className="alert alert-error" style={{ background: '#FEE2E2', color: '#EF4444', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', borderLeft: '4px solid #EF4444' }}>
                    <i className="fa-solid fa-circle-exclamation mr-2"></i> {error}
                </div>
            )}

            <DataTable columns={columns} data={payments} />
        </div>
    );
};

export default AdminPayments;
