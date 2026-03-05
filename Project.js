const db = require('../config/db');

class Project {
    static async create(clientId, title, description, budget) {
        const query = `
            INSERT INTO Projects (client_id, title, description, budget)
            VALUES ($1, $2, $3, $4)
            RETURNING *;
        `;
        const values = [clientId, title, description, budget];
        const { rows } = await db.query(query, values);
        return rows[0];
    }

    static async findAll(status = 'open', limit = 20, offset = 0) {
        const query = `
            SELECT p.*, c.company_name, u.name as client_name
            FROM Projects p
            JOIN Client_profiles c ON p.client_id = c.id
            JOIN Users u ON c.user_id = u.id
            WHERE p.status = $1
            ORDER BY p.created_at DESC
            LIMIT $2 OFFSET $3;
        `;
        const { rows } = await db.query(query, [status, limit, offset]);
        return rows;
    }

    static async findById(id) {
        const query = `
            SELECT p.*, c.company_name, u.name as client_name
            FROM Projects p
            JOIN Client_profiles c ON p.client_id = c.id
            JOIN Users u ON c.user_id = u.id
            WHERE p.id = $1;
        `;
        const { rows } = await db.query(query, [id]);
        return rows[0];
    }
}

module.exports = Project;
