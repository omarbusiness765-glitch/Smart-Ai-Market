const express = require('express');
const router = express.Router();
const { sendMessage, getConversation } = require('../controllers/messageController');
const authMiddleware = require('../middleware/authMiddleware');
const { messageValidation } = require('../middleware/validationMiddleware');

router.post('/', authMiddleware, messageValidation, sendMessage);
router.get('/:conversationWithId', authMiddleware, getConversation);

module.exports = router;
