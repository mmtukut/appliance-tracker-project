import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticateToken, async (req, res, next) => {
    try {
        const [alerts] = await pool.query(`
      SELECT a.*, d.name as device_name, d.location 
      FROM alerts a 
      JOIN devices d ON a.device_id = d.id 
      ORDER BY a.created_at DESC 
      LIMIT 100
    `);

        res.json({
            success: true,
            data: alerts,
            message: 'Alerts fetched successfully'
        });
    } catch (error) {
        next(error);
    }
});

export default router;
