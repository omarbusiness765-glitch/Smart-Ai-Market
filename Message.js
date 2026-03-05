const db = require('../config/db');

class Message {
    static async create(senderId, receiverId, message) {
        const query = `
            INSERT INTO Messages (sender_id, receiver_id, message)
            VALUES ($1, $2, $3)
            RETURNING *;
        `;
        const values = [senderId, receiverId, message];
        const { rows } = await db.query(query, values);
        return rows[0];
    }

    static async findByConversation(userId1, userId2, limit = 50, offset = 0) {
        const query = `
            SELECT m.*, u_sender.name as sender_name, u_receiver.name as receiver_name 
            FROM Messages m
            JOIN Users u_sender ON m.sender_id = u_sender.id
            JOIN Users u_receiver ON m.receiver_id = u_receiver.id
            WHERE (m.sender_id = $1 AND m.receiver_id = $2) 
               OR (m.sender_id = $2 AND m.receiver_id = $1)
            ORDER BY m.timestamp DESC
            LIMIT $3 OFFSET $4;
        `;
        const { rows } = await db.query(query, [userId1, userId2, limit, offset]);
        return rows;
    }
}

module.exports = Message;
