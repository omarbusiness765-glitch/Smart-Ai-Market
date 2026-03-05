const db = require('../config/db');

class Client {
    static async create(userId, companyName, industry, website) {
        const query = `
            INSERT INTO Client_profiles (user_id, company_name, industry, website)
            VALUES ($1, $2, $3, $4)
            RETURNING *;
        `;
        const values = [userId, companyName, industry, website];
        const { rows } = await db.query(query, values);
        return rows[0];
    }

    static async findById(id) {
        const query = `
            SELECT cp.*, u.name, u.email 
            FROM Client_profiles cp
            JOIN Users u ON cp.user_id = u.id
            WHERE cp.id = $1;
        `;
        const { rows } = await db.query(query, [id]);
        return rows[0];
    }
}

module.exports = Client;
