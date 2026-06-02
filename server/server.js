import express from 'express';
import cors from 'cors';
import pkg from 'pg';
const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());

const db = new Pool({
    host: 'localhost', 
    user: 'postgres', 
    password: 'password', 
    database: 'guestbook',
    port: 5432,
});

app.post('/api/messages', async (req, res) => {
    const {name, email, subject, body } = req.body;

    if(!name || !email || !body) {
        return res.status(400).json({ error: 'Missing Required Fields' });
    }

    const result = await db.query(
        'INSERT INTO messages (name, email, subject, body) VALUES ($1, $2, $3, $4) RETURNING id',
        [name, email, subject || '', body]
    );

    res.status(201).json({ id: result.rows[0].id });
});

app.get('/api/messages', async (_req, res) => {
    const result = await db.query('SELECT * FROM messages ORDER BY created_at DESC');
    res.json(result.rows);
});

app.delete('/api/messages/:id', async (req, res) => {
    await db.query('DELETE FROM messages WHERE id = $1', [req.params.id]);
    res.json({ ok: true });
});

app.listen(4000, () => console.log('API on http://localhost:4000'));