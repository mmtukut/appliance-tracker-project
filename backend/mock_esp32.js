import axios from 'axios';

const API_URL = 'http://localhost:5002/api';
const ESP_ID = 'ESP32-001';
const CHANNELS = [1, 2, 3, 4, 5, 6];

const delay = ms => new Promise(res => setTimeout(res, ms));

async function runMock() {
    console.log('🤖 Starting Mock ESP32 Simulation (LOCAL)...');

    try {
        // 0. Authenticate to get a token
        let token = '';
        try {
            const authRes = await axios.post(`${API_URL}/auth/login`, { username: 'admin', password: 'admin' });
            token = authRes.data.data.token;
            console.log('✅ Authenticated Mock Script');
        } catch (err) {
            console.error('❌ Failed to authenticate mock script', err.response?.data || err.message);
            return;
        }

        const config = { headers: { Authorization: `Bearer ${token}` } };

        // 1. Register devices if they don't exist
        for (let c of CHANNELS) {
            try {
                const deviceType = c <= 3 ? 'fan' : 'bulb';
                const deviceName = c <= 3 ? `Fan ${c}` : `Bulb ${c - 3}`;

                await axios.post(`${API_URL}/devices/register`, {
                    name: deviceName,
                    type: deviceType,
                    location: 'Building A, 3rd Floor',
                    esp32_id: ESP_ID,
                    channel: c,
                    current_threshold: 0.1
                }, config);
                console.log(`✅ Registered Channel ${c}`);
            } catch (err) {
                // Just ignore if already exists (Unique constraint)
            }
        }

        // 2. Loop and send sensor data
        while (true) {
            for (let c of CHANNELS) {
                try {
                    // Fetch commanded state
                    const stateRes = await axios.get(`${API_URL}/devices/${ESP_ID}/control`, config);

                    let relayState = c % 2 !== 0; // Just mock some statuses
                    let current = relayState ? (Math.random() * 0.5 + 0.15) : 0; // Green if >= 0.12

                    if (c === 3) {
                        // Simulate a fault on Channel 3 every few cycles
                        relayState = true;
                        current = 0.05; // Below threshold = YELLOW Fault
                    }

                    await axios.post(`${API_URL}/sensor-data`, {
                        esp32_id: ESP_ID,
                        channel: c,
                        current: current.toFixed(3),
                        relay_state: relayState
                    }, config);

                    console.log(`📡 Sent payload for CH ${c}: Relay=${relayState}, Curr=${current.toFixed(3)}A`);
                } catch (error) {
                    console.error(`❌ Error on CH ${c}:`, error?.response?.data || error.message);
                }
            }

            await delay(5000);
        }
    } catch (err) {
        console.error('Fatal Error:', err);
    }
}

runMock();
