import React from 'react';

const DataTable = ({ columns, data, actions }) => {
    return (
        <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ position: 'relative', width: '250px' }}>
                    <i className="fa-solid fa-search" style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', color: 'var(--light-text)' }}></i>
                    <input type="text" placeholder="Filter records..." className="form-control" style={{ paddingLeft: '35px', padding: '0.4rem 0.4rem 0.4rem 35px' }} />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-outline btn-sm"><i className="fa-solid fa-filter"></i> Filter</button>
                    <button className="btn btn-outline btn-sm"><i className="fa-solid fa-sort"></i> Sort</button>
                </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#F8FAFC', color: 'var(--light-text)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {columns.map((col, index) => (
                                <th key={index} style={{ padding: '1rem 1.5rem', fontWeight: '600', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                    {col.label}
                                </th>
                            ))}
                            {actions && <th style={{ padding: '1rem 1.5rem', fontWeight: '600', borderBottom: '1px solid rgba(0,0,0,0.05)', textAlign: 'right' }}>Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length + (actions ? 1 : 0)} style={{ padding: '2rem', textAlign: 'center', color: 'var(--light-text)' }}>
                                    No records found.
                                </td>
                            </tr>
                        ) : (
                            data.map((row, rowIndex) => (
                                <tr key={rowIndex} style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', transition: 'background 0.2s', ':hover': { background: '#F8FAFC' } }}>
                                    {columns.map((col, colIndex) => (
                                        <td key={colIndex} style={{ padding: '1rem 1.5rem', color: 'var(--text-color)', fontSize: '0.95rem' }}>
                                            {col.render ? col.render(row) : row[col.key]}
                                        </td>
                                    ))}
                                    {actions && (
                                        <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                {actions.map((ActionBlock, i) => (
                                                    <ActionBlock key={i} row={row} />
                                                ))}
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--light-text)', fontSize: '0.875rem' }}>
                <div>Showing 1 to {data.length} of {data.length} entries</div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-outline btn-sm" disabled>Previous</button>
                    <button className="btn btn-outline btn-sm">Next</button>
                </div>
            </div>
        </div>
    );
};

export default DataTable;
