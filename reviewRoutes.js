const express = require('express');
const router = express.Router();
const { postReview, getFreelancerReviews } = require('../controllers/reviewController');
const authMiddleware = require('../middleware/authMiddleware');
const { reviewValidation } = require('../middleware/validationMiddleware');

router.post('/', authMiddleware, reviewValidation, postReview);
router.get('/freelancer/:freelancerId', getFreelancerReviews);

module.exports = router;
