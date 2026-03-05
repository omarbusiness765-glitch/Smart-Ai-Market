const Message = require('../models/Message');

const sendMessage = async (req, res) => {
    try {
        const { receiverId, message } = req.body;
        const senderId = req.user.id;

        if (!receiverId || !message) {
            return res.status(400).json({ error: 'Receiver ID and message are required' });
        }

        const newMessage = await Message.create(senderId, receiverId, message);
        res.status(201).json(newMessage);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const getConversation = async (req, res) => {
    try {
        const { conversationWithId } = req.params;
        const currentUserId = req.user.id;
        const { limit, offset } = req.query;

        const messages = await Message.findByConversation(
            currentUserId,
            conversationWithId,
            limit ? parseInt(limit) : 50,
            offset ? parseInt(offset) : 0
        );

        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

module.exports = { sendMessage, getConversation };
