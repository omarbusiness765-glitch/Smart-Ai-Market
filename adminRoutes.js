const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const {
    getStats,
    getUsers,
    updateRole,
    deleteUser,
    getFreelancers,
    getProjects,
    getOrders,
    getMessages,
    updateOrderStatus,
    deleteProject,
    approveFreelancer,
    getReviews,
    deleteReview,
    getPayments
} = require('../controllers/adminController');

// All /api/admin routes must be globally protected by BOTH auth and admin middleware
router.use(authMiddleware);
router.use(adminMiddleware);

router.get('/stats', getStats);
router.get('/users', getUsers);
router.patch('/users/:id/role', updateRole);
router.delete('/users/:id', deleteUser);

router.get('/freelancers', getFreelancers);
router.patch('/freelancers/:id/approve', approveFreelancer);

router.get('/projects', getProjects);
router.delete('/projects/:id', deleteProject);

router.get('/orders', getOrders);
router.patch('/orders/:id/status', updateOrderStatus);

router.get('/messages', getMessages);

router.get('/reviews', getReviews);
router.delete('/reviews/:id', deleteReview);

router.get('/payments', getPayments);

module.exports = router;
