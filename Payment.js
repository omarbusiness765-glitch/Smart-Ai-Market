const db = require('../config/db');

class Payment {
    static async create(orderId, amount, paymentMethod) {
        const query = `
            INSERT INTO Payments (order_id, amount, payment_method)
            VALUES ($1, $2, $3)
            RETURNING *;
        `;
        const values = [orderId, amount, paymentMethod];
        const { rows } = await db.query(query, values);
        return rows[0];
    }

    static async updateStatus(id, paymentStatus) {
        const query = `
            UPDATE Payments 
            SET payment_status = $1
            WHERE id = $2
            RETURNING *;
        `;
        const { rows } = await db.query(query, [paymentStatus, id]);
        return rows[0];
    }
}

module.exports = Payment;
