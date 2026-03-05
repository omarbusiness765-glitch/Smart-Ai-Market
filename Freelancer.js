const db = require('../config/db');

class Freelancer {
    static async create(userId, title, skills, portfolioUrl, experienceYears, hourlyRate) {
        const query = `
            INSERT INTO Freelancer_profiles (user_id, title, skills, portfolio_url, experience_years, hourly_rate)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *;
        `;
        const values = [userId, title, skills, portfolioUrl, experienceYears, hourlyRate];
        const { rows } = await db.query(query, values);
        return rows[0];
    }

    static async findById(id) {
        const query = `
            SELECT fp.*, u.name, u.email 
            FROM Freelancer_profiles fp
            JOIN Users u ON fp.user_id = u.id
            WHERE fp.id = $1;
        `;
        const { rows } = await db.query(query, [id]);
        return rows[0];
    }

    static async findAll(limit = 20, offset = 0, searchQuery = '') {
        let query = `
            SELECT fp.*, u.name 
            FROM Freelancer_profiles fp
            JOIN Users u ON fp.user_id = u.id
        `;
        const values = [];

        if (searchQuery) {
            query += ` WHERE fp.skills ILIKE $1 OR fp.title ILIKE $1`;
            values.push(`%${searchQuery}%`);
        }

        query += ` ORDER BY fp.rating DESC LIMIT $${values.length + 1} OFFSET $${values.length + 2};`;
        values.push(limit, offset);

        const { rows } = await db.query(query, values);
        return rows;
    }

    static async updateProfile(id, updates) {
        const setClause = [];
        const values = [];
        let index = 1;

        for (const [key, value] of Object.entries(updates)) {
            setClause.push(`${key} = $${index}`);
            values.push(value);
            index++;
        }

        if (setClause.length === 0) return null;

        values.push(id);
        const query = `
            UPDATE Freelancer_profiles 
            SET ${setClause.join(', ')}
            WHERE id = $${index}
            RETURNING *;
        `;
        const { rows } = await db.query(query, values);
        return rows[0];
    }
}

module.exports = Freelancer;
