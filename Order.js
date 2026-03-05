const db = require('../config/db');

class Order {
    static async create(projectId, freelancerId, clientId, price) {
        const query = `
            INSERT INTO Orders (project_id, freelancer_id, client_id, price)
            VALUES ($1, $2, $3, $4)
            RETURNING *;
        `;
        const values = [projectId, freelancerId, clientId, price];
        const { rows } = await db.query(query, values);
        return rows[0];
    }

    static async updateStatus(id, status) {
        const query = `
            UPDATE Orders 
            SET status = $1
            WHERE id = $2
            RETURNING *;
        `;
        const { rows } = await db.query(query, [status, id]);
        return rows[0];
    }

    static async findForUser(userId, role) {
        let query = `
            SELECT o.*, p.title as project_title 
            FROM Orders o
            LEFT JOIN Projects p ON o.project_id = p.id
        `;

        if (role === 'client') {
            query += ` JOIN Client_profiles c ON o.client_id = c.id WHERE c.user_id = $1`;
        } else {
            query += ` JOIN Freelancer_profiles f ON o.freelancer_id = f.id WHERE f.user_id = $1`;
        }

        query += ` ORDER BY o.created_at DESC;`;

        const { rows } = await db.query(query, [userId]);
        return rows;
    }
}

module.exports = Order;
