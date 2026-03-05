const Order = require('../models/Order');

const createOrder = async (req, res) => {
    try {
        if (req.user.role !== 'client') {
            return res.status(403).json({ error: 'Only clients can place orders' });
        }

        const { projectId, freelancerId, clientId, price } = req.body;

        if (!freelancerId || !clientId || !price) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const newOrder = await Order.create(projectId, freelancerId, clientId, price);
        res.status(201).json(newOrder);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const getOrders = async (req, res) => {
    try {
        const orders = await Order.findForUser(req.user.id, req.user.role);
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ error: 'Status is required' });
        }

        const updatedOrder = await Order.updateStatus(id, status);
        if (!updatedOrder) {
            return res.status(404).json({ error: 'Order not found' });
        }

        res.json(updatedOrder);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

module.exports = { createOrder, getOrders, updateOrderStatus };
