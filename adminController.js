const { pool } = require('../config/db');

const getStats = async (req, res) => {
    try {
        const usersCount = await pool.query('SELECT COUNT(*) FROM Users');
        const freelancersCount = await pool.query(`SELECT COUNT(*) FROM Users WHERE role = 'freelancer'`);
        const clientsCount = await pool.query(`SELECT COUNT(*) FROM Users WHERE role = 'client'`);
        const projectsCount = await pool.query('SELECT COUNT(*) FROM Projects');
        const ordersCount = await pool.query('SELECT COUNT(*) FROM Orders');
        const revenueSum = await pool.query('SELECT SUM(price) FROM Orders WHERE status = $1', ['completed']);

        res.json({
            totalUsers: parseInt(usersCount.rows[0].count),
            totalFreelancers: parseInt(freelancersCount.rows[0].count),
            totalClients: parseInt(clientsCount.rows[0].count),
            totalProjects: parseInt(projectsCount.rows[0].count),
            totalOrders: parseInt(ordersCount.rows[0].count),
            totalRevenue: revenueSum.rows[0].sum || 0
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch admin stats' });
    }
};

const getUsers = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 20;
        const page = parseInt(req.query.page) || 1;
        const offset = (page - 1) * limit;

        const { rows } = await pool.query(
            'SELECT id, name, email, role, created_at FROM Users ORDER BY created_at DESC LIMIT $1 OFFSET $2',
            [limit, offset]
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};

const updateRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;
        const { rows } = await pool.query('UPDATE Users SET role = $1 WHERE id = $2 RETURNING id, role', [role, id]);
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update user role' });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM Users WHERE id = $1', [id]);
        res.json({ message: 'User deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete user' });
    }
};

const getFreelancers = async (req, res) => {
    try {
        const query = `
            SELECT fp.id, fp.user_id, fp.title, fp.skills, fp.experience_years, fp.hourly_rate, fp.rating, u.name, u.email 
            FROM Freelancer_profiles fp
            JOIN Users u ON fp.user_id = u.id
            ORDER BY u.created_at DESC
        `;
        const { rows } = await pool.query(query);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch freelancers' });
    }
};

const getProjects = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 20;
        const page = parseInt(req.query.page) || 1;
        const offset = (page - 1) * limit;

        const query = `
            SELECT p.*, cp.company_name, u.name as client_name 
            FROM Projects p
            JOIN Client_profiles cp ON p.client_id = cp.id
            JOIN Users u ON cp.user_id = u.id
            ORDER BY p.created_at DESC
            LIMIT $1 OFFSET $2
        `;
        const { rows } = await pool.query(query, [limit, offset]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch projects' });
    }
};

const getOrders = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 20;
        const page = parseInt(req.query.page) || 1;
        const offset = (page - 1) * limit;

        const query = `
            SELECT o.*, 
                   fp.title as freelancer_service, 
                   cp.company_name as client_company
            FROM Orders o
            LEFT JOIN Freelancer_profiles fp ON o.freelancer_id = fp.id
            LEFT JOIN Client_profiles cp ON o.client_id = cp.id
            ORDER BY o.created_at DESC
            LIMIT $1 OFFSET $2
        `;
        const { rows } = await pool.query(query, [limit, offset]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
};

const getMessages = async (req, res) => {
    try {
        const query = `
            SELECT m.*, 
                   su.name as sender_name, 
                   ru.name as receiver_name
            FROM Messages m
            JOIN Users su ON m.sender_id = su.id
            JOIN Users ru ON m.receiver_id = ru.id
            ORDER BY m.timestamp DESC LIMIT 100
        `;
        const { rows } = await pool.query(query);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch messages' });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const { rows } = await pool.query('UPDATE Orders SET status = $1 WHERE id = $2 RETURNING *', [status, id]);
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update order status' });
    }
};

const deleteProject = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM Projects WHERE id = $1', [id]);
        res.json({ message: 'Project deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete project' });
    }
};

const approveFreelancer = async (req, res) => {
    try {
        const { id } = req.params;
        const { rows } = await pool.query(`UPDATE Freelancer_profiles SET status = 'approved' WHERE id = $1 RETURNING *`, [id]);
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Failed to approve freelancer' });
    }
};

const getReviews = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 20;
        const page = parseInt(req.query.page) || 1;
        const offset = (page - 1) * limit;
        const query = `
            SELECT r.*, u.name as client_name, fp.title as freelancer_service 
            FROM Reviews r
            JOIN Orders o ON r.order_id = o.id
            JOIN Client_profiles cp ON o.client_id = cp.id
            JOIN Users u ON cp.user_id = u.id
            JOIN Freelancer_profiles fp ON r.freelancer_id = fp.id
            ORDER BY r.created_at DESC
            LIMIT $1 OFFSET $2
        `;
        const { rows } = await pool.query(query, [limit, offset]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch reviews' });
    }
};

const deleteReview = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM Reviews WHERE id = $1', [id]);
        res.json({ message: 'Review deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete review' });
    }
};

const getPayments = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 20;
        const page = parseInt(req.query.page) || 1;
        const offset = (page - 1) * limit;

        // Mocking payments from Orders since a dedicated Payments table hasn't been mapped to Orders fully
        const query = `
            SELECT id as payment_id, client_id, freelancer_id, price as amount, status, created_at as payment_date 
            FROM Orders 
            WHERE status = 'completed'
            ORDER BY created_at DESC
            LIMIT $1 OFFSET $2
        `;
        const { rows } = await pool.query(query, [limit, offset]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch payments' });
    }
};

module.exports = {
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
};
