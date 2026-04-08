import express from 'express';
import deviceService from '../services/deviceService.js';

const router = express.Router();

// Receive sensor readings from ESP32
router.post('/', async (req, res, next) => {
    try {
        const { esp32_id, channel, current, relay_state } = req.body;

        if (!esp32_id || channel === undefined || current === undefined || relay_state === undefined) {
            return res.status(400).json({
                success: false,
                error: { code: 'INVALID_PAYLOAD', message: 'Missing sensor payload properties' }
            });
        }

        const device = await deviceService.processSensorData(esp32_id, channel, current, relay_state);

        res.json({
            success: true,
            data: device,
            message: 'Sensor data processed successfully'
        });
    } catch (error) {
        if (error.message.includes('Device not registered')) {
            return res.status(404).json({
                success: false,
                error: { code: 'DEVICE_NOT_FOUND', message: error.message }
            });
        }
        next(error);
    }
});

export default router;
