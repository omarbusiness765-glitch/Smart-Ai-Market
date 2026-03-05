const express = require('express');
const router = express.Router();
const { getServices, getServiceById, createService } = require('../controllers/marketplaceController');
const authMiddleware = require('../middleware/authMiddleware');
const { serviceValidation } = require('../middleware/validationMiddleware');

router.get('/', getServices);
router.get('/:id', getServiceById);
router.post('/', authMiddleware, serviceValidation, createService);

module.exports = router;
