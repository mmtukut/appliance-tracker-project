export function classifyState(device, currentReading, relayState) {
    // Try to use device specific threshold or default to 0.1
    const THRESHOLD = parseFloat(device.current_threshold) || 0.1;
    const HYSTERESIS = 0.02;

    // Device is intentionally OFF
    if (!relayState || relayState === 'false' || relayState == 0) {
        return 'RED';
    }

    // Device is ON and working
    if (currentReading > (THRESHOLD + HYSTERESIS)) {
        return 'GREEN';
    }

    // Device is ON but no current = FAULTY
    if (currentReading < (THRESHOLD - HYSTERESIS)) {
        return 'YELLOW';
    }

    // Within hysteresis band - maintain previous state
    return device.status || 'RED';
}
