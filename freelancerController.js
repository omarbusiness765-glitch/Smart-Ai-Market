const Freelancer = require('../models/Freelancer');

const getFreelancers = async (req, res) => {
    try {
        const { search, limit, offset } = req.query;
        const freelancers = await Freelancer.findAll(
            limit ? parseInt(limit) : 20,
            offset ? parseInt(offset) : 0,
            search
        );
        res.json(freelancers);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const getFreelancerById = async (req, res) => {
    try {
        const { id } = req.params;
        const freelancer = await Freelancer.findById(id);
        if (!freelancer) {
            return res.status(404).json({ error: 'Freelancer not found' });
        }
        res.json(freelancer);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updateProfile = async (req, res) => {
    try {
        // Ensure only freelancers can update their own profile
        if (req.user.role !== 'freelancer') {
            return res.status(403).json({ error: 'Unauthorized access' });
        }

        const { id } = req.params;
        const updates = req.body;

        const updatedProfile = await Freelancer.updateProfile(id, updates);
        res.json(updatedProfile);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

module.exports = { getFreelancers, getFreelancerById, updateProfile };
