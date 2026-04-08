import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';
import { io } from '../server.js';

const router = express.Router();

// Get all devices
router.get('/', authenticateToken, async (req, res, next) => {
    try {
        const [devices] = await pool.query('SELECT * FROM devices');
        res.json({ success: true, data: devices, message: 'Devices fetched successfully' });
    } catch (error) {
        next(error);
    }
});

// Get a single device
router.get('/:id', authenticateToken, async (req, res, next) => {
    try {
        const [devices] = await pool.query('SELECT * FROM devices WHERE id = ?', [req.params.id]);
        if (devices.length === 0) {
            return res.status(404).json({ success: false, error: { code: 'DEVICE_NOT_FOUND', message: 'Device not found' } });
        }
        res.json({ success: true, data: devices[0], message: 'Device fetched successfully' });
    } catch (error) {
        next(error);
    }
});

// Register a new device
router.post('/register', authenticateToken, async (req, res, next) => {
    try {
        const { name, type, location, esp32_id, channel, current_threshold } = req.body;

        const [result] = await pool.query(
            `INSERT INTO devices (name, type, location, esp32_id, channel, current_threshold)
       VALUES (?, ?, ?, ?, ?, ?)`,
            [name, type, location, esp32_id, channel, current_threshold || 0.100]
        );

        res.json({
            success: true,
            data: { id: result.insertId },
            message: 'Device registered successfully'
        });
    } catch (error) {
        next(error);
    }
});

// Send ON/OFF command
router.post('/:id/control', authenticateToken, async (req, res, next) => {
    try {
        const { state } = req.body; // true or false
        if (state === undefined) {
            return res.status(400).json({ success: false, error: { code: 'INVALID_PAYLOAD', message: 'State boolean is required' } });
        }

        const [devices] = await pool.query('SELECT * FROM devices WHERE id = ?', [req.params.id]);
        if (devices.length === 0) {
            return res.status(404).json({ success: false, error: { code: 'DEVICE_NOT_FOUND', message: 'Device not found' } });
        }

        const device = devices[0];

        // In a real system, we might push the command to an MQTT broker or a database queue 
        // that the ESP32 checks periodically if it's polling HTTP.
        // For this design, ESP32 polls GET /api/devices/:id/control or we can use WebSockets.
        // The prompt says "GET /api/devices/{id}/control" for ESP32. We will store `target_state` if possible, 
        // but the schema doesn't have `target_state`.
        // Let's assume hitting this endpoint will forcefully toggle the relay state immediately in DB, 
        // and broadcast it.

        const newStateBool = Boolean(state);
        const mockCurrent = newStateBool ? 0.2 : 0; // Simulate current

        // We update DB immediately so dashboard is responsive.
        // In real IoT, this is tricky without dual `desired_state` vs `actual_state`.
        await pool.query('UPDATE devices SET relay_state = ? WHERE id = ?', [newStateBool, device.id]);

        // Broadcast requested change 
        // Actually we can also mock DeviceService classifying logic if we want, but let's just emit it
        io.emit('device_update', { device_id: device.id, relay_state: newStateBool, status: newStateBool ? 'GREEN' : 'RED', last_current: mockCurrent });

        res.json({ success: true, data: { state: newStateBool }, message: `Device ${newStateBool ? 'ON' : 'OFF'} command issued` });
    } catch (error) {
        next(error);
    }
});

// Endpoint for ESP32 to GET its commanded state
router.get('/:id/control', async (req, res, next) => {
    try {
        const [devices] = await pool.query('SELECT relay_state FROM devices WHERE esp32_id = ? OR id = ?', [req.params.id, req.params.id]);
        if (devices.length === 0) {
            return res.status(404).json({ success: false, error: { code: 'DEVICE_NOT_FOUND', message: 'Device not found' } });
        }
        res.json({ success: true, data: { state: !!devices[0].relay_state } });
    } catch (error) {
        next(error);
    }
});

export default router;
