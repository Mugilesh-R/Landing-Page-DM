import mysql from 'mysql2/promise';

export default async function handler(req, res) {
    const id = req.query.id;

    try {
        const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            database: process.env.DB_NAME
        });

        const [rows] = await db.execute("SELECT * FROM blogs WHERE id = ?", [id]);

        if (rows.length === 0)
            return res.json({ success: false, message: "Not found" });

        res.json({ success: true, blog: rows[0] });

    } catch (err) {
        res.json({ success: false, error: err });
    }
}
