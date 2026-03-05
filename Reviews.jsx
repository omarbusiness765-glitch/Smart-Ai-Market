import React, { useState } from 'react';
import api from '../services/api';

const Reviews = ({ targetFreelancerId, targetOrderId }) => {
    const [rating, setRating] = useState(5);
    const [reviewText, setReviewText] = useState('');
    const [status, setStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Simplified mock payload, usually you get orderId/clientId natively from context
            const payload = {
                orderId: targetOrderId || 1,
                clientId: JSON.parse(localStorage.getItem('user'))?.id || 1,
                freelancerId: targetFreelancerId,
                rating,
                reviewText
            };

            await api.post('/reviews', payload);
            setStatus({ type: 'success', msg: 'Review submitted. Thank you!' });
            setReviewText('');
        } catch (error) {
            setStatus({
                type: 'error',
                msg: error.response?.data?.error || 'Failed to submit review'
            });
        }
    };

    return (
        <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Leave a Review</h3>
            {status && <div className={`alert alert-${status.type}`} style={{ color: status.type === 'success' ? 'green' : 'red', marginBottom: '1rem' }}>{status.msg}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                    <label>Rating (1-5 Stars)</label>
                    <select className="form-control" value={rating} onChange={(e) => setRating(parseInt(e.target.value))}>
                        <option value={5}>5 - Excellent</option>
                        <option value={4}>4 - Good</option>
                        <option value={3}>3 - Average</option>
                        <option value={2}>2 - Poor</option>
                        <option value={1}>1 - Terrible</option>
                    </select>
                </div>
                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                    <label>Your Feedback</label>
                    <textarea
                        className="form-control"
                        rows="3"
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        placeholder="Describe your experience working with this freelancer..."
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary">Submit Review</button>
            </form>
        </div>
    );
};

export default Reviews;
