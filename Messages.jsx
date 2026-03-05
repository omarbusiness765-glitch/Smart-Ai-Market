import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import DataTable from '../../components/admin/DataTable';

const AdminMessages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const { data } = await api.get('/admin/messages');
            setMessages(data);
        } catch (err) {
            setError('Failed to fetch platform messages.');
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        { key: 'id', label: 'MSG ID', render: (row) => `#MSG-${row.id}` },
        {
            key: 'parties',
            label: 'Conversation Between',
            render: (row) => (
                <div>
                    <span style={{ fontWeight: '600' }}>{row.sender_name}</span>
                    <i className="fa-solid fa-arrow-right mx-2" style={{ color: 'var(--light-text)', padding: '0 0.5rem' }}></i>
                    <span style={{ fontWeight: '600', color: 'var(--primary-color)' }}>{row.receiver_name}</span>
                </div>
            )
        },
        {
            key: 'content',
            label: 'Message Snippet',
            render: (row) => (
                <div style={{ color: 'var(--light-text)', fontStyle: 'italic', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    "{row.message}"
                </div>
            )
        },
        {
            key: 'timestamp',
            label: 'Timestamp',
            render: (row) => new Date(row.timestamp).toLocaleString()
        }
    ];

    if (loading) {
        return (
            <div>
                <h1 style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Message Logs</h1>
                {/* Skeleton Loader */}
                <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ height: '30px', background: '#f1f5f9', borderRadius: '4px', marginBottom: '1rem', width: '40%' }}></div>
                    <div style={{ height: '50px', background: '#f1f5f9', borderRadius: '4px', marginBottom: '1rem' }}></div>
                    <div style={{ height: '50px', background: '#f1f5f9', borderRadius: '4px', marginBottom: '1rem' }}></div>
                    <div style={{ height: '50px', background: '#f1f5f9', borderRadius: '4px' }}></div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', margin: 0 }}>Message Logs</h1>
                    <p style={{ color: 'var(--light-text)', margin: '0.5rem 0 0 0' }}>Monitor cross-platform communications for Terms of Service violations.</p>
                </div>
            </div>

            {error && (
                <div className="alert alert-error" style={{ background: '#FEE2E2', color: '#EF4444', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', borderLeft: '4px solid #EF4444' }}>
                    <i className="fa-solid fa-circle-exclamation mr-2"></i> {error}
                </div>
            )}

            <DataTable columns={columns} data={messages} />
        </div>
    );
};

export default AdminMessages;
