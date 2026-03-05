const express = require('express');
const router = express.Router();
const { getFreelancers, getFreelancerById, updateProfile } = require('../controllers/freelancerController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', getFreelancers);
router.get('/:id', getFreelancerById);
router.post('/profile', authMiddleware, updateProfile); // Using POST as requested (typically PUT/PATCH)

module.exports = router;
