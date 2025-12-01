import mysql from 'mysql2/promise';

export default async function handler(req, res) {
    try {
        const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            database: process.env.DB_NAME
        });

        const [blogs] = await db.execute(
            "SELECT id, title, thumbnail, excerpt FROM blogs ORDER BY created_at DESC"
        );

        res.json({ success: true, blogs });

    } catch (err) {
        res.json({ success: false, error: err });
    }
}
