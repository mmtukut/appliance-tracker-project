import express from 'express';
import pool from '../config/database.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = express.Router();

router.post('/login', async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                error: { code: 'VALIDATION_ERROR', message: 'Username and password are required' }
            });
        }

        const [users] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);

        // For demo purposes, we will allow login with username "admin" and password "admin"
        // By auto-creating them if no user exists and it's the first time
        if (users.length === 0) {
            if (username === 'admin' && password === 'admin') {
                const hashedPassword = await bcrypt.hash(password, 10);
                await pool.query(
                    'INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)',
                    ['admin', 'admin@appliancetracker.com', hashedPassword, 'admin']
                );
            } else {
                return res.status(401).json({
                    success: false,
                    error: { code: 'INVALID_CREDENTIALS', message: 'Invalid username or password' }
                });
            }
        }

        const [dbUsers] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
        const user = dbUsers[0];

        const match = await bcrypt.compare(password, user.password_hash);

        if (!match) {
            return res.status(401).json({
                success: false,
                error: { code: 'INVALID_CREDENTIALS', message: 'Invalid username or password' }
            });
        }

        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRY || '7d' }
        );

        res.json({
            success: true,
            data: {
                token,
                user: {
                    id: user.id,
                    username: user.username,
                    role: user.role
                }
            },
            message: 'Login successful'
        });
    } catch (error) {
        next(error);
    }
});

export default router;
