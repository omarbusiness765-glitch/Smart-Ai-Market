const Review = require('../models/Review');

const postReview = async (req, res) => {
    try {
        if (req.user.role !== 'client') {
            return res.status(403).json({ error: 'Only clients can leave reviews' });
        }

        const { orderId, clientId, freelancerId, rating, reviewText } = req.body;

        if (!orderId || !clientId || !freelancerId || !rating) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ error: 'Rating must be between 1 and 5' });
        }

        const newReview = await Review.create(orderId, clientId, freelancerId, rating, reviewText);
        res.status(201).json(newReview);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const getFreelancerReviews = async (req, res) => {
    try {
        const { freelancerId } = req.params;
        const reviews = await Review.findByFreelancer(freelancerId);
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

module.exports = { postReview, getFreelancerReviews };
