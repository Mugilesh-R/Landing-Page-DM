import mysql from 'mysql2/promise';

export default async function handler(req, res) {
    if (req.method !== "POST")
        return res.status(405).json({ success: false, message: "Method Not Allowed" });

    const { title, thumbnail, excerpt, content } = req.body;

    try {
        const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            database: process.env.DB_NAME
        });

        await db.execute(
            "INSERT INTO blogs (title, thumbnail, excerpt, content) VALUES (?, ?, ?, ?)",
            [title, thumbnail, excerpt, content]
        );

        res.json({ success: true });

    } catch (err) {
        res.json({ success: false, error: err });
    }
}
