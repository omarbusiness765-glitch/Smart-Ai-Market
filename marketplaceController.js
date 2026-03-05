const Service = require('../models/Service');

const getServices = async (req, res) => {
    try {
        const { category, limit, offset } = req.query;
        const services = await Service.findAll(
            category,
            limit ? parseInt(limit) : 20,
            offset ? parseInt(offset) : 0
        );
        res.json(services);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const getServiceById = async (req, res) => {
    try {
        const { id } = req.params;
        const service = await Service.findById(id);
        if (!service) {
            return res.status(404).json({ error: 'Service not found' });
        }
        res.json(service);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const createService = async (req, res) => {
    try {
        if (req.user.role !== 'freelancer') {
            return res.status(403).json({ error: 'Only freelancers can post services' });
        }

        const { freelancerId, title, description, category, price, deliveryTime } = req.body;

        if (!title || !description || !category || !price || !deliveryTime) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const newService = await Service.create(freelancerId, title, description, category, price, deliveryTime);
        res.status(201).json(newService);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

module.exports = { getServices, getServiceById, createService };
