const db = require('../config/db');

class Review {
    static async create(orderId, clientId, freelancerId, rating, reviewText) {
        const query = `
            INSERT INTO Reviews (order_id, client_id, freelancer_id, rating, review_text)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *;
        `;
        const values = [orderId, clientId, freelancerId, rating, reviewText];
        const { rows } = await db.query(query, values);
        return rows[0];
    }

    static async findByFreelancer(freelancerId) {
        const query = `
            SELECT r.*, c.company_name, u.name as client_name
            FROM Reviews r
            JOIN Client_profiles c ON r.client_id = c.id
            JOIN Users u ON c.user_id = u.id
            WHERE r.freelancer_id = $1
            ORDER BY r.id DESC;
        `;
        const { rows } = await db.query(query, [freelancerId]);
        return rows;
    }
}

module.exports = Review;
