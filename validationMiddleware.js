const { body, validationResult } = require('express-validator');

// Generic validation check extractor
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// Validation Rules
const registerValidation = [
    body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('role').isIn(['client', 'freelancer']).withMessage('Role must be user or freelancer'),
    validate
];

const loginValidation = [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
    validate
];

const projectValidation = [
    body('title').trim().isLength({ min: 3 }).withMessage('Title must be at least 3 characters'),
    body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
    body('budget').notEmpty().withMessage('Budget classification is required'),
    validate
];

const serviceValidation = [
    body('title').trim().isLength({ min: 5 }).withMessage('Service title is required'),
    body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
    body('price').isNumeric().withMessage('Price must be a number'),
    body('category').notEmpty().withMessage('Category is required'),
    validate
];

const messageValidation = [
    body('receiverId').isInt().withMessage('Valid recipient ID required'),
    body('message').trim().isLength({ min: 1 }).withMessage('Message content cannot be empty'),
    validate
];

const reviewValidation = [
    body('orderId').isInt().withMessage('Order reference required'),
    body('freelancerId').isInt().withMessage('Freelancer ID required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('reviewText').trim().notEmpty().withMessage('Feedback text is required'),
    validate
];

module.exports = {
    registerValidation,
    loginValidation,
    projectValidation,
    serviceValidation,
    messageValidation,
    reviewValidation
};
