const adminMiddleware = (req, res, next) => {
    // This assumes authMiddleware runs first and attaches req.user
    if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
    }

    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied. Admin privileges required.' });
    }

    next();
};

module.exports = adminMiddleware;
