import pool from '../config/database.js';
import { io } from '../server.js';
import { classifyState } from '../utils/stateClassifier.js';

class DeviceService {
    async processSensorData(espId, channel, current, relayState) {
        // 1. Find device
        const [devices] = await pool.query(
            'SELECT * FROM devices WHERE esp32_id = ? AND channel = ?',
            [espId, channel]
        );

        if (devices.length === 0) {
            throw new Error(`Device not registered: ESP ${espId} Channel ${channel}`);
        }

        const device = devices[0];
        const isRelayOn = ['true', '1', true, 1].includes(relayState);
        const parsedCurrent = parseFloat(current);

        // 2. Classify new state
        const newStatus = classifyState(device, parsedCurrent, isRelayOn);

        // 3. Update device
        await pool.query(
            `UPDATE devices 
       SET last_current = ?, relay_state = ?, status = ?, last_seen = NOW()
       WHERE id = ?`,
            [parsedCurrent, isRelayOn, newStatus, device.id]
        );

        // 4. Create sensor reading
        const power = parsedCurrent * 220; // V * A = W
        await pool.query(
            `INSERT INTO sensor_readings (device_id, current, relay_state, power)
       VALUES (?, ?, ?, ?)`,
            [device.id, parsedCurrent, isRelayOn, power]
        );

        // 5. Create alert if fault detected
        if (newStatus === 'YELLOW' && device.status !== 'YELLOW') {
            await pool.query(
                `INSERT INTO alerts (device_id, alert_type, message, severity)
         VALUES (?, 'FAULT_DETECTED', ?, 'high')`,
                [device.id, `${device.name} is not functioning despite being powered on`]
            );

            // Broadcast alert
            io.emit('alert_created', {
                device_id: device.id,
                message: `${device.name} is not functioning despite being powered on`,
                status: 'YELLOW',
                timestamp: new Date().toISOString()
            });
        }

        // 6. Broadcast status update if changed or simply data update
        io.emit('device_update', {
            device_id: device.id,
            status: newStatus,
            last_current: parsedCurrent,
            relay_state: isRelayOn
        });

        return { ...device, status: newStatus, last_current: parsedCurrent, relay_state: isRelayOn };
    }
}

export default new DeviceService();
