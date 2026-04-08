# 🏗️ ELECTRICAL APPLIANCE MAINTENANCE TRACKING SYSTEM
## Complete Development Instructions for AI Assistant (Cursor/Windsurf/Claude)

---

## 🎯 PROJECT MISSION

Build a **production-ready IoT web application** that monitors office electrical appliances (fans and bulbs) in real-time, detects faults using current sensors, and displays status using an intuitive traffic-light system (Green/Red/Yellow) on a beautiful web dashboard.

**Target Deployment:** Nigerian office environments with WiFi infrastructure
**Total Budget:** ₦25,000-35,000 per 8-channel monitoring unit
**User Experience Standard:** Airbnb-level design quality - clean, modern, intuitive

---

## 🎨 DESIGN PHILOSOPHY & AESTHETIC REQUIREMENTS

### Visual Style: "Airbnb for Industrial IoT"
- **Clean & Minimal:** Lots of white space, no clutter
- **Modern Typography:** Inter or SF Pro for primary text, monospace for technical data
- **Sophisticated Color Palette:**
  - Primary: `#FF385C` (Airbnb red) for alerts
  - Success: `#00A699` (teal) for active devices  
  - Warning: `#FFB400` (amber) for faults
  - Neutral: `#222222` for text, `#F7F7F7` for backgrounds
- **Card-Based Layout:** Each appliance in its own card with subtle shadows
- **Smooth Animations:** Framer Motion for state transitions, loading states
- **Responsive Grid:** Works beautifully on desktop (primary) and mobile
- **Data Visualization:** Clean charts using Recharts library, not overwhelming

### UI Components Reference:
Look at Airbnb's dashboard aesthetics:
- Generous padding (2rem+)
- Rounded corners (12-16px)
- Subtle box shadows (`shadow-lg`)
- Hover states that lift cards slightly
- Icons from Lucide React (not Font Awesome - more modern)
- Status indicators with pulsing animation for faults

---

## 🏛️ SYSTEM ARCHITECTURE OVERVIEW

```
┌─────────────────────────────────────────────────────────────────┐
│                         WEB DASHBOARD                            │
│  (React + Tailwind + Vite) - Airbnb-inspired Design            │
│  - Real-time status cards (Green/Red/Yellow)                    │
│  - Historical charts, Maintenance logs, Alerts                  │
└────────────────┬────────────────────────────────────────────────┘
                 │ HTTP/WebSocket
                 ↓
┌─────────────────────────────────────────────────────────────────┐
│                     BACKEND API SERVER                           │
│  (Node.js + Express + MySQL OR Python Django)                   │
│  - RESTful API endpoints                                        │
│  - WebSocket for real-time updates                             │
│  - Authentication & Authorization                               │
│  - Data persistence & historical analysis                       │
└────────────────┬────────────────────────────────────────────────┘
                 │ HTTP POST (sensor data)
                 │ HTTP GET (control commands)
                 ↓
┌─────────────────────────────────────────────────────────────────┐
│                ESP32 MICROCONTROLLER NODE                        │
│  (Arduino C++ Firmware)                                         │
│  - WiFi connectivity                                            │
│  - Current sensor reading (ACS712 x8)                           │
│  - Relay control (8-channel module)                             │
│  - Three-state classification algorithm                         │
└────────────────┬────────────────────────────────────────────────┘
                 │
      ┌──────────┴──────────┐
      ↓                     ↓
┌──────────┐          ┌──────────┐
│  RELAYS  │          │ SENSORS  │
│ (8-chan) │◄────────►│(ACS712x8)│
└────┬─────┘          └────┬─────┘
     │                     │
     ↓                     ↓
 [APPLIANCES]         [Current Flow]
  Fans, Bulbs          Measurement
```

---

## 📦 TECH STACK (Use Exactly These)

### Frontend
- **Framework:** React 18+ with Vite (fast, modern)
- **Styling:** Tailwind CSS 3+ (utility-first)
- **UI Components:** shadcn/ui (Radix primitives - Airbnb quality)
- **Icons:** Lucide React (modern, consistent)
- **Charts:** Recharts (clean, React-native)
- **Animations:** Framer Motion (smooth, professional)
- **HTTP Client:** Axios
- **Real-time:** Socket.IO client OR native WebSocket
- **State Management:** Zustand (lightweight) OR React Context
- **Routing:** React Router v6

### Backend (Choose ONE - Recommend Node.js for simplicity)

**Option A: Node.js (RECOMMENDED for this project)**
- **Runtime:** Node.js 18+ LTS
- **Framework:** Express.js 4+
- **Database:** MySQL 8+ with `mysql2` driver
- **ORM:** Prisma (modern, type-safe)
- **Real-time:** Socket.IO server
- **Authentication:** JWT (jsonwebtoken)
- **Validation:** Zod
- **Environment:** dotenv

**Option B: Python Django (As per academic spec)**
- **Version:** Python 3.10+, Django 4.2+
- **Database:** MySQL with `mysqlclient`
- **Real-time:** Django Channels + Redis
- **API:** Django REST Framework
- **Authentication:** Django built-in + JWT

### Hardware
- **Platform:** ESP32-WROOM-32 (Arduino framework)
- **IDE:** Arduino IDE 2.0+ OR PlatformIO
- **Libraries:**
  - WiFi.h (built-in)
  - HTTPClient.h (for REST API)
  - ArduinoJson.h (v6+)
  - WebSocketsClient.h (optional for real-time)

### Database Schema
- **MySQL 8.0+** (community edition)
- **Tables:** devices, sensor_readings, alerts, users, maintenance_logs

---

## 🚀 IMPLEMENTATION ROADMAP (Build in This Order)

### Phase 1: Backend Foundation (Week 1)
1. **Setup:**
   - Initialize Node.js/Django project
   - Configure MySQL database connection
   - Setup environment variables (.env)
   - Create database schema and migrations

2. **Core API Endpoints:**
   ```
   POST   /api/devices/register      - Register new device (ESP32)
   GET    /api/devices                - List all devices
   GET    /api/devices/:id            - Get single device status
   POST   /api/sensor-data            - Receive sensor readings from ESP32
   POST   /api/devices/:id/control    - Send ON/OFF command
   GET    /api/alerts                 - Get maintenance alerts
   POST   /api/auth/login             - User authentication
   ```

3. **Real-time Setup:**
   - Implement WebSocket/Socket.IO connection
   - Broadcast status updates to connected clients
   - Handle ESP32 heartbeat/connection status

4. **Three-State Classification Logic:**
   ```javascript
   // Pseudo-code
   function classifyDeviceState(device, currentReading, relayState) {
     const THRESHOLD = 0.1; // Amps
     
     if (!relayState) {
       return 'RED';    // Intentionally OFF
     }
     
     if (currentReading > THRESHOLD) {
       return 'GREEN';  // Working properly
     }
     
     return 'YELLOW';   // FAULTY (relay ON but no current)
   }
   ```

### Phase 2: Frontend Development (Week 2)
1. **Project Setup:**
   - Create Vite + React + Tailwind project
   - Install shadcn/ui components
   - Setup routing with React Router
   - Configure Axios for API calls

2. **Pages to Build:**
   ```
   /login              - Authentication page
   /dashboard          - Main monitoring dashboard (PRIORITY)
   /devices            - Device management/configuration
   /analytics          - Historical data & trends
   /alerts             - Maintenance alerts & logs
   /settings           - User preferences
   ```

3. **Key Components:**
   - `<StatusCard />` - Individual appliance with traffic light
   - `<DeviceGrid />` - Responsive grid of status cards
   - `<LiveChart />` - Real-time current flow visualization
   - `<AlertBanner />` - Flashing yellow alerts for faults
   - `<Navbar />` - Top navigation with user menu
   - `<Sidebar />` - Optional side navigation

4. **Dashboard Layout (CRITICAL - This is what users see):**
   ```
   ┌────────────────────────────────────────────────┐
   │  [Logo]  Dashboard    [User]  [Settings] [🔔] │ ← Top navbar
   ├────────────────────────────────────────────────┤
   │                                                │
   │  Office Monitoring - Building A, 3rd Floor    │ ← Page title
   │  Last updated: 2s ago                         │
   │                                                │
   │  ┌─────────┐  ┌─────────┐  ┌─────────┐       │
   │  │ FAN 1   │  │ FAN 2   │  │ FAN 3   │       │
   │  │  ● GREEN│  │● YELLOW │  │  ● RED  │       │ ← Status cards
   │  │ 0.45A   │  │ 0.00A ⚠│  │  OFF     │       │
   │  │ [OFF]   │  │ [OFF]   │  │ [ON]     │       │ ← Control button
   │  └─────────┘  └─────────┘  └─────────┘       │
   │                                                │
   │  ┌─────────┐  ┌─────────┐  ┌─────────┐       │
   │  │ BULB 1  │  │ BULB 2  │  │ BULB 3  │       │
   │  │ ● GREEN │  │ ● GREEN │  │● YELLOW │       │
   │  │ 0.15A   │  │ 0.14A   │  │ 0.00A ⚠│       │
   │  └─────────┘  └─────────┘  └─────────┘       │
   │                                                │
   │  📊 Current Consumption (Last 24h)            │ ← Charts
   │  [Line chart showing trends]                  │
   │                                                │
   └────────────────────────────────────────────────┘
   ```

5. **Color Coding (STRICT):**
   - Green `#00A699`: Pulsing green circle, device working
   - Red `#717171`: Gray circle, device off (not an error)
   - Yellow `#FFB400`: **Flashing** yellow circle + ⚠ icon, needs maintenance

### Phase 3: Hardware/Firmware (Week 3)
1. **ESP32 Setup:**
   - Configure WiFi credentials (SSID, password)
   - Implement WiFi auto-reconnect
   - Setup HTTP client for API calls

2. **Sensor Reading:**
   - Configure ACS712 ADC reading (GPIO pins 34-39)
   - Implement voltage divider if needed (5V → 3.3V)
   - Average multiple samples to reduce noise
   - Convert ADC value to Amperes

3. **Relay Control:**
   - Configure relay GPIO pins (e.g., GPIO 25-32)
   - Implement relay activation/deactivation functions
   - Add safety delays (50ms between operations)

4. **Main Loop Logic:**
   ```cpp
   void loop() {
     // Every 5 seconds:
     for (int i = 0; i < 8; i++) {
       float current = readCurrentSensor(i);
       bool relayState = digitalRead(relayPins[i]);
       
       // Send to server
       sendSensorData(i, current, relayState);
     }
     
     // Check for incoming commands
     checkForControlCommands();
     
     delay(5000);
   }
   ```

5. **API Integration:**
   - POST sensor readings to `/api/sensor-data`
   - GET control commands from `/api/devices/{id}/control`
   - Handle 401/403 errors (authentication)

### Phase 4: Integration & Testing (Week 4)
1. **End-to-End Flow:**
   - ESP32 sends sensor data → Backend stores → Frontend displays
   - User clicks button → Frontend sends command → Backend forwards → ESP32 toggles relay
   - Fault detected → Backend creates alert → Frontend shows yellow card

2. **Testing Scenarios:**
   - Simulate normal operation (Green)
   - Disconnect bulb (Yellow - fault detection)
   - Turn off device via dashboard (Red)
   - WiFi interruption recovery
   - Multiple simultaneous users

3. **Performance:**
   - Dashboard updates within 5 seconds of status change
   - WebSocket latency < 1 second
   - Database queries optimized (indexed)

---

## 📁 PROJECT STRUCTURE (Exactly as Provided)

```
appliance-tracker-project/
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── StatusCard.jsx
│   │   │   ├── DeviceGrid.jsx
│   │   │   ├── LiveChart.jsx
│   │   │   ├── AlertBanner.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ui/            # shadcn components
│   │   ├── pages/             # Route pages
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Devices.jsx
│   │   │   └── Analytics.jsx
│   │   ├── services/          # API calls
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── hooks/             # Custom React hooks
│   │   │   ├── useDevices.js
│   │   │   └── useRealtime.js
│   │   ├── utils/             # Helper functions
│   │   │   └── stateClassifier.js
│   │   ├── assets/            # Images, logos
│   │   ├── styles/            # Global CSS
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   │   └── vite.svg
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env.example
├── backend/
│   ├── api/
│   │   ├── devices.js         # Device endpoints
│   │   ├── sensors.js         # Sensor data endpoints
│   │   ├── alerts.js          # Alert endpoints
│   │   └── auth.js            # Authentication
│   ├── models/
│   │   ├── Device.js
│   │   ├── SensorReading.js
│   │   ├── Alert.js
│   │   └── User.js
│   ├── services/
│   │   ├── deviceService.js
│   │   ├── sensorService.js
│   │   └── alertService.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── validator.js
│   ├── config/
│   │   ├── database.js
│   │   └── socket.js
│   ├── utils/
│   │   └── stateClassifier.js
│   ├── server.js             # Main entry point
│   ├── package.json
│   ├── prisma/
│   │   └── schema.prisma     # If using Prisma
│   └── .env.example
├── hardware/
│   ├── esp32_firmware/
│   │   ├── esp32_firmware.ino
│   │   ├── config.h
│   │   ├── sensors.cpp
│   │   ├── relays.cpp
│   │   └── wifi_manager.cpp
│   ├── circuit_diagrams/
│   │   └── schematic.pdf
│   └── datasheets/
│       ├── ESP32.pdf
│       ├── ACS712.pdf
│       └── relay_module.pdf
├── database/
│   ├── migrations/
│   │   └── 001_initial_schema.sql
│   └── seeds/
│       └── sample_data.sql
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── HARDWARE_SETUP.md
│   ├── DEPLOYMENT.md
│   └── USER_GUIDE.md
├── tests/
│   ├── frontend/
│   ├── backend/
│   └── hardware/
├── .gitignore
├── README.md
├── LICENSE
└── SYSTEM_PROMPT.md         # This file
```

---

## 🗄️ DATABASE SCHEMA (MySQL)

```sql
-- Create database
CREATE DATABASE appliance_tracker CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE appliance_tracker;

-- Users table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'operator', 'viewer') DEFAULT 'operator',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Devices table (represents each appliance)
CREATE TABLE devices (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    type ENUM('fan', 'bulb', 'other') NOT NULL,
    location VARCHAR(200),
    esp32_id VARCHAR(50) NOT NULL,  -- ESP32 MAC address
    channel INT NOT NULL,            -- Relay channel (1-8)
    current_threshold DECIMAL(5,3) DEFAULT 0.100,  -- Amps
    status ENUM('GREEN', 'RED', 'YELLOW') DEFAULT 'RED',
    last_current DECIMAL(5,3) DEFAULT 0.000,
    relay_state BOOLEAN DEFAULT FALSE,
    last_seen TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY (esp32_id, channel)
);

-- Sensor readings (time-series data)
CREATE TABLE sensor_readings (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    device_id INT NOT NULL,
    current DECIMAL(5,3) NOT NULL,
    voltage DECIMAL(5,2) DEFAULT 220.0,
    power DECIMAL(7,2),              -- Calculated watts
    relay_state BOOLEAN,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE,
    INDEX idx_device_timestamp (device_id, timestamp),
    INDEX idx_timestamp (timestamp)
);

-- Alerts table
CREATE TABLE alerts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    device_id INT NOT NULL,
    alert_type ENUM('FAULT_DETECTED', 'DEVICE_OFFLINE', 'THRESHOLD_EXCEEDED') NOT NULL,
    message TEXT,
    severity ENUM('low', 'medium', 'high') DEFAULT 'medium',
    acknowledged BOOLEAN DEFAULT FALSE,
    acknowledged_by INT NULL,
    acknowledged_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE,
    FOREIGN KEY (acknowledged_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_created_at (created_at),
    INDEX idx_acknowledged (acknowledged, created_at)
);

-- Maintenance logs
CREATE TABLE maintenance_logs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    device_id INT NOT NULL,
    performed_by INT NOT NULL,
    action VARCHAR(200) NOT NULL,
    notes TEXT,
    cost DECIMAL(10,2),
    performed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE,
    FOREIGN KEY (performed_by) REFERENCES users(id),
    INDEX idx_device_performed (device_id, performed_at)
);
```

---

## 🔐 ENVIRONMENT VARIABLES

Create `.env` files in both frontend and backend:

**backend/.env:**
```env
# Server
NODE_ENV=development
PORT=5000
API_BASE_URL=http://localhost:5000

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=appliance_tracker
DB_PASSWORD=your_secure_password
DB_NAME=appliance_tracker

# JWT
JWT_SECRET=your_super_secret_jwt_key_min_32_chars
JWT_EXPIRY=7d

# CORS
FRONTEND_URL=http://localhost:5173

# WebSocket
SOCKET_PORT=5001

# Optional: Cloud deployment
# AWS_REGION=us-east-1
# AWS_ACCESS_KEY_ID=xxx
```

**frontend/.env:**
```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5001
VITE_APP_NAME=Appliance Tracker
```

---

## 🎨 FRONTEND SPECIFIC INSTRUCTIONS

### Styling Guidelines
1. **Use Tailwind utility classes** - NO custom CSS unless absolutely necessary
2. **Consistent spacing:** Use multiples of 4 (p-4, p-8, p-12)
3. **Shadows:** Use `shadow-lg` for cards, `shadow-xl` for modals
4. **Animations:** All transitions should be `transition-all duration-300`
5. **Responsive breakpoints:**
   - Mobile-first approach
   - `sm:` (640px) - Tablets
   - `md:` (768px) - Small laptops
   - `lg:` (1024px) - Desktops (primary target)

### StatusCard Component Example
```jsx
function StatusCard({ device }) {
  const statusColors = {
    GREEN: 'bg-teal-500',
    RED: 'bg-gray-400',
    YELLOW: 'bg-amber-500'
  };
  
  const isPulsing = device.status === 'YELLOW';
  
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900">{device.name}</h3>
        <div className={`w-4 h-4 rounded-full ${statusColors[device.status]} ${isPulsing ? 'animate-pulse' : ''}`} />
      </div>
      
      <p className="text-3xl font-bold text-gray-800">{device.last_current}A</p>
      <p className="text-sm text-gray-500">{device.location}</p>
      
      {device.status === 'YELLOW' && (
        <div className="mt-4 flex items-center gap-2 text-amber-600">
          <AlertTriangle className="w-5 h-5" />
          <span className="font-medium">Maintenance Required</span>
        </div>
      )}
      
      <button 
        className="mt-4 w-full py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-colors"
        onClick={() => toggleDevice(device.id)}
      >
        {device.relay_state ? 'Turn OFF' : 'Turn ON'}
      </button>
    </div>
  );
}
```

### Real-time Connection Example
```javascript
import io from 'socket.io-client';

const socket = io(import.meta.env.VITE_WS_URL);

socket.on('device_update', (data) => {
  // Update state when device status changes
  updateDeviceInState(data.device_id, data.status);
});

socket.on('alert_created', (alert) => {
  // Show toast notification
  showAlert(alert.message, 'warning');
});
```

---

## 🔧 BACKEND SPECIFIC INSTRUCTIONS

### API Response Format (STRICT)
All API responses must follow this structure:

```javascript
// Success response
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully"
}

// Error response
{
  "success": false,
  "error": {
    "code": "DEVICE_NOT_FOUND",
    "message": "Device with ID 123 does not exist"
  }
}
```

### Three-State Classification Service
```javascript
// backend/services/deviceService.js
class DeviceService {
  classifyState(device, currentReading, relayState) {
    const THRESHOLD = device.current_threshold || 0.1;
    const HYSTERESIS = 0.02;
    
    // Device is intentionally OFF
    if (!relayState) {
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
    return device.status;
  }
  
  async processSensorData(espId, channel, current, relayState) {
    const device = await Device.findOne({ where: { esp32_id: espId, channel } });
    if (!device) throw new Error('Device not registered');
    
    const newStatus = this.classifyState(device, current, relayState);
    
    // Update device
    await device.update({
      last_current: current,
      relay_state: relayState,
      status: newStatus,
      last_seen: new Date()
    });
    
    // Create sensor reading
    await SensorReading.create({
      device_id: device.id,
      current,
      relay_state,
      power: current * 220 // V * A = W
    });
    
    // Create alert if fault detected
    if (newStatus === 'YELLOW' && device.status !== 'YELLOW') {
      await Alert.create({
        device_id: device.id,
        alert_type: 'FAULT_DETECTED',
        message: `${device.name} is not functioning despite being powered on`,
        severity: 'high'
      });
      
      // Broadcast to connected clients
      io.emit('alert_created', { device_id: device.id, status: 'YELLOW' });
    }
    
    // Broadcast status update
    io.emit('device_update', { device_id: device.id, status: newStatus });
    
    return device;
  }
}
```

### Authentication Middleware
```javascript
// backend/middleware/auth.js
const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({
      success: false,
      error: { code: 'NO_TOKEN', message: 'Authentication required' }
    });
  }
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        error: { code: 'INVALID_TOKEN', message: 'Token is invalid or expired' }
      });
    }
    req.user = user;
    next();
  });
}

module.exports = { authenticateToken };
```

---

## ⚡ HARDWARE SPECIFIC INSTRUCTIONS

### ESP32 Configuration
```cpp
// config.h
#define WIFI_SSID "YourOfficeWiFi"
#define WIFI_PASSWORD "YourPassword"
#define SERVER_URL "http://192.168.1.100:5000"
#define DEVICE_ID "ESP32-001"

// Pin assignments
const int RELAY_PINS[8] = {25, 26, 27, 14, 12, 13, 15, 2};
const int SENSOR_PINS[8] = {36, 39, 34, 35, 32, 33, 25, 26};

// Calibration
const float VOLTAGE_DIVIDER_RATIO = 0.66;  // 3.3V / 5V
const float ACS712_SENSITIVITY = 0.100;    // 100mV/A for 20A variant
const float ADC_TO_VOLTAGE = 3.3 / 4095.0; // 12-bit ADC
```

### Main Loop Structure
```cpp
void loop() {
  unsigned long currentMillis = millis();
  
  // Every 5 seconds, read sensors and send data
  if (currentMillis - lastSensorRead >= 5000) {
    lastSensorRead = currentMillis;
    
    for (int i = 0; i < 8; i++) {
      float current = readCurrentSensor(i);
      bool relayState = digitalRead(RELAY_PINS[i]);
      
      sendSensorData(i, current, relayState);
    }
  }
  
  // Every 2 seconds, check for control commands
  if (currentMillis - lastCommandCheck >= 2000) {
    lastCommandCheck = currentMillis;
    checkForControlCommands();
  }
  
  // Maintain WiFi connection
  if (WiFi.status() != WL_CONNECTED) {
    reconnectWiFi();
  }
}
```

### Current Sensor Reading
```cpp
float readCurrentSensor(int channel) {
  int rawValue = analogRead(SENSOR_PINS[channel]);
  
  // Average 10 samples to reduce noise
  long sum = 0;
  for (int i = 0; i < 10; i++) {
    sum += analogRead(SENSOR_PINS[channel]);
    delay(10);
  }
  rawValue = sum / 10;
  
  // Convert ADC to voltage
  float voltage = rawValue * ADC_TO_VOLTAGE * VOLTAGE_DIVIDER_RATIO;
  
  // Convert voltage to current (ACS712 output: 2.5V at 0A)
  float current = (voltage - 2.5) / ACS712_SENSITIVITY;
  
  return abs(current);  // Absolute value for AC
}
```

---

## 🚨 CRITICAL REQUIREMENTS (DO NOT SKIP)

### 1. Security
- [ ] **NO** hardcoded passwords in code
- [ ] All API endpoints require authentication (except /login)
- [ ] Use HTTPS in production
- [ ] Sanitize all user inputs
- [ ] SQL injection prevention (use parameterized queries)
- [ ] XSS prevention (escape HTML in frontend)

### 2. Error Handling
- [ ] Every API call has try-catch
- [ ] User-friendly error messages (not raw stack traces)
- [ ] 404 page for invalid routes
- [ ] Graceful degradation if WebSocket fails

### 3. Performance
- [ ] Database queries optimized (use indexes)
- [ ] Lazy loading for historical charts
- [ ] Debounce rapid control button clicks
- [ ] Limit sensor data stored (e.g., keep last 30 days)

### 4. Nigerian Context Adaptations
- [ ] Prices in Naira (₦)
- [ ] Power outage resilience (ESP32 auto-reconnect)
- [ ] Works with intermittent WiFi
- [ ] Low bandwidth usage (JSON payloads < 1KB)

### 5. Code Quality
- [ ] Consistent naming conventions (camelCase for JS, snake_case for SQL)
- [ ] Comments for complex logic
- [ ] README with setup instructions
- [ ] Environment variable examples (`.env.example`)

---

## 📊 TESTING CHECKLIST

### Manual Testing Scenarios
1. **Normal Operation:**
   - Turn on device → Should show GREEN within 5 seconds
   - Dashboard should update automatically

2. **Fault Detection:**
   - Disconnect bulb while relay is ON
   - Should show YELLOW with alert notification
   - Should create entry in alerts table

3. **Intentional OFF:**
   - Click "Turn OFF" button
   - Should show RED (gray circle)
   - No alert should be created

4. **Network Interruption:**
   - Disconnect WiFi from ESP32
   - Should auto-reconnect when WiFi returns
   - No data loss during disconnection

5. **Multiple Users:**
   - Open dashboard in 2 browsers
   - Action in one should reflect in other via WebSocket

---

## 🎯 DEFINITION OF DONE

The project is complete when:

✅ **Functional:**
- ESP32 successfully sends sensor data to backend
- Backend stores data in MySQL
- Frontend displays real-time status (Green/Red/Yellow)
- Control buttons work (ON/OFF)
- Fault alerts appear when device fails
- Historical charts show past 24 hours

✅ **Visual:**
- Dashboard looks professional (Airbnb quality)
- Responsive on desktop and mobile
- Smooth animations, no janky transitions
- Clear visual hierarchy

✅ **Technical:**
- All API endpoints documented
- Database schema exported as SQL file
- ESP32 firmware compiles without errors
- README includes setup instructions

✅ **Deployed:**
- Backend running on local network
- Frontend accessible via browser
- ESP32 connected and reporting

---

## 🆘 COMMON ISSUES & SOLUTIONS

### Issue: ESP32 won't connect to WiFi
**Solution:**
- Check SSID/password in config.h
- Ensure 2.4GHz WiFi (ESP32 doesn't support 5GHz)
- Move ESP32 closer to router
- Check serial monitor for error messages

### Issue: Frontend not receiving real-time updates
**Solution:**
- Verify WebSocket connection in browser console
- Check CORS settings in backend
- Ensure Socket.IO versions match (client & server)

### Issue: Database connection fails
**Solution:**
- Verify MySQL is running: `sudo service mysql status`
- Check credentials in .env
- Create database manually if doesn't exist

### Issue: YELLOW status not triggering
**Solution:**
- Lower current threshold (currently 0.1A)
- Check ACS712 wiring (correct polarity)
- Verify voltage divider calculation

---

## 📚 ADDITIONAL RESOURCES

- **Tailwind CSS Docs:** https://tailwindcss.com/docs
- **shadcn/ui Components:** https://ui.shadcn.com/docs
- **React Router:** https://reactrouter.com/
- **Express.js Guide:** https://expressjs.com/
- **Socket.IO Docs:** https://socket.io/docs/
- **ESP32 Arduino Core:** https://docs.espressif.com/projects/arduino-esp32/
- **ACS712 Datasheet:** (included in hardware/datasheets/)

---

## 🎬 FINAL NOTES FOR AI ASSISTANT

**Tone & Style:**
- Write clean, readable code with comments
- Use modern ES6+ syntax (arrow functions, async/await, destructuring)
- Prefer functional React (hooks) over class components
- Be consistent with naming (don't mix styles)

**Prioritization:**
- **First:** Get the core working (ESP32 → Backend → Frontend)
- **Second:** Make it beautiful (Airbnb design)
- **Third:** Add nice-to-haves (charts, analytics, advanced features)

**Questions to Clarify:**
If unsure during development:
1. Should this feature be real-time or can it be delayed?
2. What should happen if the database query fails?
3. How should errors be displayed to the user?

**Remember:** 
This is a **real system** that will be deployed in **Nigerian offices**. It must be:
- Reliable (99% uptime goal)
- Affordable (₦25k-35k hardware cost)
- Easy to use (no technical training required)
- Beautiful (Airbnb-level design)

Good luck! Build something amazing. 🚀
