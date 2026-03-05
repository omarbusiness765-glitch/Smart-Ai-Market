const db = require('../config/db');

class User {
    static async create(name, email, passwordHash, role) {
        const query = `
            INSERT INTO Users (name, email, password_hash, role)
            VALUES ($1, $2, $3, $4)
            RETURNING id, name, email, role, created_at;
        `;
        const values = [name, email, passwordHash, role];
        const { rows } = await db.query(query, values);
        return rows[0];
    }

    static async createWithProfile(name, email, passwordHash, role) {
        // Assume db exposes the raw pool instance if required, or we can use generic query 
        // since we just need transaction. Let's use the pool export directly.
        const pool = require('../config/db').pool;
        const client = await pool.connect();

        try {
            await client.query('BEGIN');

            const insertUserQuery = `
                INSERT INTO Users (name, email, password_hash, role)
                VALUES ($1, $2, $3, $4)
                RETURNING id, name, email, role, created_at;
            `;
            const { rows: userRows } = await client.query(insertUserQuery, [name, email, passwordHash, role]);
            const user = userRows[0];

            if (role === 'client') {
                const clientProfileQuery = `
                    INSERT INTO Client_profiles (user_id, company_name)
                    VALUES ($1, $2);
                `;
                await client.query(clientProfileQuery, [user.id, name]);
            } else if (role === 'freelancer') {
                const freelancerProfileQuery = `
                    INSERT INTO Freelancer_profiles (user_id, title)
                    VALUES ($1, $2);
                `;
                // Default title
                await client.query(freelancerProfileQuery, [user.id, 'AI Specialist']);
            }

            await client.query('COMMIT');
            return user;
        } catch (error) {
            await client.query('ROLLBACK');
            throw error;
        } finally {
            client.release();
        }
    }

    static async findByEmail(email) {
        const query = 'SELECT * FROM Users WHERE email = $1;';
        const { rows } = await db.query(query, [email]);
        return rows[0];
    }

    static async findById(id) {
        const query = 'SELECT id, name, email, role, created_at FROM Users WHERE id = $1;';
        const { rows } = await db.query(query, [id]);
        return rows[0];
    }
}

module.exports = User;
