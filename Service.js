const db = require('../config/db');

class Service {
    static async create(freelancerId, title, description, category, price, deliveryTime) {
        const query = `
            INSERT INTO Services (freelancer_id, title, description, category, price, delivery_time)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *;
        `;
        const values = [freelancerId, title, description, category, price, deliveryTime];
        const { rows } = await db.query(query, values);
        return rows[0];
    }

    static async findById(id) {
        const query = `
            SELECT s.*, f.title as freelancer_title, u.name as freelancer_name
            FROM Services s
            JOIN Freelancer_profiles f ON s.freelancer_id = f.id
            JOIN Users u ON f.user_id = u.id
            WHERE s.id = $1;
        `;
        const { rows } = await db.query(query, [id]);
        return rows[0];
    }

    static async findAll(category = '', limit = 20, offset = 0) {
        let query = `
            SELECT s.*, f.rating, u.name as freelancer_name
            FROM Services s
            JOIN Freelancer_profiles f ON s.freelancer_id = f.id
            JOIN Users u ON f.user_id = u.id
        `;
        const values = [];

        if (category) {
            query += ` WHERE s.category = $1`;
            values.push(category);
        }

        query += ` ORDER BY s.id DESC LIMIT $${values.length + 1} OFFSET $${values.length + 2};`;
        values.push(limit, offset);

        const { rows } = await db.query(query, values);
        return rows;
    }
}

module.exports = Service;
