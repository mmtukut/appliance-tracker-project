import { useEffect, useState } from 'react';
import socket from '../services/socket.js';
import useDevices from './useDevices.js';

export default function useRealtime() {
    const updateDeviceStatus = useDevices(state => state.updateDeviceStatus);
    const fetchDevices = useDevices(state => state.fetchDevices);
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        // Initial fetch
        fetchDevices();

        // Connect socket if token exists
        const token = localStorage.getItem('token');
        if (token && !socket.connected) {
            socket.connect();
        }

        const onDeviceUpdate = (data) => {
            updateDeviceStatus(data.device_id, {
                status: data.status,
                relay_state: data.relay_state,
                last_current: data.last_current
            });
        };

        const onAlertCreated = (alertData) => {
            setAlerts(prev => [alertData, ...prev]);
            // Optional: Show a toast here
        };

        socket.on('device_update', onDeviceUpdate);
        socket.on('alert_created', onAlertCreated);

        return () => {
            socket.off('device_update', onDeviceUpdate);
            socket.off('alert_created', onAlertCreated);
        };
    }, [fetchDevices, updateDeviceStatus]);

    return { alerts, setAlerts };
}
