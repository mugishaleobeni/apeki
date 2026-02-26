const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));


const startServer = async () => {
    try {
        console.log('Initializing database...');
        
        await db.query('SELECT 1');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
app.get('/', (req, res) => {
    res.send('I am running successfully ')
});

// --- Students API ---

app.post('/api/students', async (req, res) => {
    const { firstname, lastname, email, phone, level } = req.body;
    if (!firstname || !lastname || !email || !phone || !level) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    try {
        const [result] = await db.execute(
            'INSERT INTO students (firstname, lastname, email, phone, level) VALUES (?, ?, ?, ?, ?)',
            [firstname, lastname, email, phone, level]
        );
        res.status(201).json({ id: result.insertId, message: 'Student registered successfully' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email already exists' });
        }
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/students', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM students');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/students/:id', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Student not found' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.put('/api/students/:id', async (req, res) => {
    const { firstname, lastname, email, phone, level } = req.body;
    try {
        await db.execute(
            'UPDATE students SET firstname=?, lastname=?, email=?, phone=?, level=? WHERE id=?',
            [firstname, lastname, email, phone, level, req.params.id]
        );
        res.json({ message: 'Student updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /api/students/:id
app.delete('/api/students/:id', async (req, res) => {
    try {
        await db.execute('DELETE FROM students WHERE id = ?', [req.params.id]);
        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- Companies API ---

app.post('/api/companies', async (req, res) => {
    const { company_name, address, supervisor_name, supervisor_phone } = req.body;
    if (!company_name || !address || !supervisor_name || !supervisor_phone) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    try {
        const [result] = await db.execute(
            'INSERT INTO companies (company_name, address, supervisor_name, supervisor_phone) VALUES (?, ?, ?, ?)',
            [company_name, address, supervisor_name, supervisor_phone]
        );
        res.status(201).json({ id: result.insertId, message: 'Company registered successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/companies', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM companies');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/companies/:id', async (req, res) => {
    const { company_name, address, supervisor_name, supervisor_phone } = req.body;
    try {
        await db.execute(
            'UPDATE companies SET company_name=?, address=?, supervisor_name=?, supervisor_phone=? WHERE id=?',
            [company_name, address, supervisor_name, supervisor_phone, req.params.id]
        );
        res.json({ message: 'Company updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/companies/:id', async (req, res) => {
    try {
        await db.execute('DELETE FROM companies WHERE id = ?', [req.params.id]);
        res.json({ message: 'Company deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- Internships API ---

app.post('/api/internship', async (req, res) => {
    const { student_id, company_id, start_date, end_date, status } = req.body;
    if (!student_id || !company_id || !start_date || !end_date || !status) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    try {
        const [result] = await db.execute(
            'INSERT INTO internships (student_id, company_id, start_date, end_date, status) VALUES (?, ?, ?, ?, ?)',
            [student_id, company_id, start_date, end_date, status]
        );
        res.status(201).json({ id: result.insertId, message: 'Internship assigned successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/internship', async (req, res) => {
    try {
        const query = `
            SELECT i.*, s.firstname, s.lastname, c.company_name 
            FROM internships i
            JOIN students s ON i.student_id = s.id
            JOIN companies c ON i.company_id = c.id
        `;
        const [rows] = await db.execute(query);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/internship/:id', async (req, res) => {
    const { student_id, company_id, start_date, end_date, status } = req.body;
    try {
        await db.execute(
            'UPDATE internships SET student_id=?, company_id=?, start_date=?, end_date=?, status=? WHERE id=?',
            [student_id, company_id, start_date, end_date, status, req.params.id]
        );
        res.json({ message: 'Internship updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/internship/:id', async (req, res) => {
    try {
        await db.execute('DELETE FROM internships WHERE id = ?', [req.params.id]);
        res.json({ message: 'Internship deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
