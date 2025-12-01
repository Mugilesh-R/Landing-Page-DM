import mysql from 'mysql2/promise';

export default async function handler(req, res) {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            database: process.env.DB_NAME
        });

        const [rows] = await connection.execute(
            "SELECT id, title, thumbnail, excerpt FROM blogs ORDER BY created_at DESC LIMIT 3"
        );

        res.status(200).json({
            success: true,
            blogs: rows
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "DB Connection Failed"
        });
    }
}
