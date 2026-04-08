import { create } from 'zustand';
import api from '../services/api.js';

const useDevices = create((set, get) => ({
    devices: [],
    loading: false,
    error: null,

    fetchDevices: async () => {
        set({ loading: true, error: null });
        try {
            const response = await api.get('/devices');
            set({ devices: response.data, loading: false });
        } catch (error) {
            set({ error: error.message || 'Failed to fetch devices', loading: false });
        }
    },

    updateDeviceStatus: (deviceId, statusUpdate) => {
        set((state) => ({
            devices: state.devices.map(device =>
                device.id === deviceId ? { ...device, ...statusUpdate } : device
            )
        }));
    },

    toggleDevice: async (deviceId, currentState) => {
        try {
            const response = await api.post(`/devices/${deviceId}/control`, {
                state: !currentState
            });
            get().updateDeviceStatus(deviceId, { relay_state: response.data.state });
            return response.data;
        } catch (error) {
            console.error('Failed to toggle device:', error);
            throw error;
        }
    }
}));

export default useDevices;
