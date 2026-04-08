import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_WS_URL || 'ws://localhost:5001', {
    autoConnect: false, // We connect manually after login or mount
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: Infinity
});

export default socket;
