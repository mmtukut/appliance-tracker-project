# 🏢 Electrical Appliance Maintenance Tracking System

> **IoT-based real-time monitoring system for office electrical appliances with intelligent fault detection**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![React](https://img.shields.io/badge/react-18.2.0-blue)](https://reactjs.org/)
[![MySQL](https://img.shields.io/badge/mysql-8.0+-orange)](https://www.mysql.com/)

---

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [System Architecture](#system-architecture)
- [Quick Start](#quick-start)
- [Installation](#installation)
- [Hardware Setup](#hardware-setup)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

This system provides **real-time monitoring and fault detection** for electrical appliances (fans and bulbs) in Nigerian office environments. Unlike traditional switches that only indicate power status, this system uses **current sensors** to detect if devices are actually working.

### The Problem
- Faulty appliances go undetected for days/weeks
- Energy waste from non-functional devices still drawing power
- Manual inspection is time-consuming and unreliable
- Delayed maintenance affects productivity and comfort

### The Solution
**Three-State Traffic Light System:**
- 🟢 **GREEN**: Device is ON and working properly
- 🔴 **RED**: Device is OFF (intentionally)
- 🟡 **YELLOW**: Device is FAULTY (power supplied but not working - **needs maintenance**)

---

## ✨ Features

### For Facility Managers
- ✅ Real-time dashboard showing all appliances at a glance
- ✅ Instant fault alerts (flashing yellow indicators)
- ✅ Historical data and trend analysis
- ✅ Remote ON/OFF control
- ✅ Maintenance log tracking

### For System Administrators
- ✅ Multi-user authentication with role-based access
- ✅ RESTful API for integration
- ✅ WebSocket for real-time updates
- ✅ MySQL database for reliable storage
- ✅ Comprehensive logging

### For Engineers
- ✅ Open-source hardware and software
- ✅ ESP32-based (affordable, widely available)
- ✅ Modular design (easy to extend)
- ✅ Well-documented codebase
- ✅ Nigerian deployment-ready (WiFi, low cost)

---

## 🏗️ System Architecture

```
┌─────────────┐       HTTP/WebSocket       ┌─────────────┐
│   Frontend  │ <------------------------> │   Backend   │
│(React+Vite) │                             │(Node.js/Py) │
└─────────────┘                             └──────┬──────┘
                                                   │
                                                   │ MySQL
                                                   ↓
                                            ┌─────────────┐
                                            │  Database   │
                                            └─────────────┘
                                                   ↑
                                                   │ HTTP POST
                                                   │
                                            ┌──────┴──────┐
                                            │    ESP32    │
                                            │Microcontroll│
                                            └──────┬──────┘
                                                   │
                    ┌──────────────────────────────┼──────────────────────────────┐
                    ↓                              ↓                              ↓
              ┌──────────┐                  ┌──────────┐                  ┌──────────┐
              │ ACS712   │                  │ Relay    │                  │ Applianc │
              │ Sensors  │                  │ Module   │                  │ es (8x)  │
              └──────────┘                  └──────────┘                  └──────────┘
```

**Components:**
- **Frontend**: React + Tailwind CSS (Airbnb-inspired design)
- **Backend**: Node.js + Express OR Python Django
- **Database**: MySQL 8.0+
- **Hardware**: ESP32 + ACS712 sensors + 8-channel relay

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ LTS
- MySQL 8.0+
- Arduino IDE 2.0+ (for ESP32)
- ESP32 development board
- ACS712 current sensors (×8)
- 8-channel relay module

### Installation (5 minutes)

```bash
# 1. Clone the repository
git clone https://github.com/mmtukut/appliance-tracker.git
cd appliance-tracker

# 2. Setup Backend
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
node database/migrate.js  # Run migrations

# 3. Setup Frontend
cd ../frontend
npm install
cp .env.example .env
# Edit .env with API URL

# 4. Start Development Servers
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend  
cd frontend && npm run dev

# 5. Open browser
# Visit: http://localhost:5173
```

### First Login
- **Username**: `admin`
- **Password**: `admin123`
- **⚠️ Change password immediately after first login!**

---

## 💻 Installation

### Detailed Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env - Set these values:
# DB_USER=your_mysql_username
# DB_PASSWORD=your_mysql_password
# JWT_SECRET=generate_a_random_32char_string

# Run database migrations
node database/migrate.js

# Start server
npm run dev
```

**Backend runs on:** `http://localhost:5000`

### Detailed Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

**Frontend runs on:** `http://localhost:5173`

### Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Run the schema
source database/migrations/001_initial_schema.sql

# Verify tables created
USE appliance_tracker;
SHOW TABLES;
```

---

## ⚡ Hardware Setup

### Components Required

| Component | Quantity | Est. Cost (₦) |
|-----------|----------|---------------|
| ESP32-WROOM-32 | 1 | 4,500 |
| ACS712-20A Sensor | 8 | 6,400 (800×8) |
| 8-Channel Relay Module | 1 | 3,500 |
| 5V Power Supply | 1 | 2,000 |
| Jumper Wires | 1 set | 500 |
| Project Enclosure | 1 | 2,000 |
| **TOTAL** | | **₦18,900** |

### Wiring Diagram

```
ESP32 Pin Connections:

Relay Module:
GPIO 25 → Relay 1 (Fan 1)
GPIO 26 → Relay 2 (Fan 2)
GPIO 27 → Relay 3 (Fan 3)
GPIO 14 → Relay 4 (Bulb 1)
GPIO 12 → Relay 5 (Bulb 2)
GPIO 13 → Relay 6 (Bulb 3)
GPIO 15 → Relay 7 (Spare)
GPIO 2  → Relay 8 (Spare)

ACS712 Sensors:
GPIO 36 → Sensor 1 (Fan 1 current)
GPIO 39 → Sensor 2 (Fan 2 current)
GPIO 34 → Sensor 3 (Fan 3 current)
GPIO 35 → Sensor 4 (Bulb 1 current)
GPIO 32 → Sensor 5 (Bulb 2 current)
GPIO 33 → Sensor 6 (Bulb 3 current)
GPIO 25 → Sensor 7 (Spare)
GPIO 26 → Sensor 8 (Spare)

Power:
5V → Relay Module VCC, ACS712 VCC
GND → Common Ground (ESP32, Relay, Sensors)
```

### ESP32 Firmware Upload

1. Open Arduino IDE
2. Install ESP32 board support:
   - Go to: File → Preferences
   - Add URL: `https://dl.espressif.com/dl/package_esp32_index.json`
   - Go to: Tools → Board → Boards Manager
   - Search "ESP32" → Install

3. Open `hardware/esp32_firmware/esp32_firmware.ino`
4. Edit `config.h`:
   ```cpp
   #define WIFI_SSID "YourOfficeWiFi"
   #define WIFI_PASSWORD "YourPassword"
   #define SERVER_URL "http://192.168.1.100:5000"  // Your backend IP
   ```

5. Select board: Tools → Board → ESP32 Dev Module
6. Select port: Tools → Port → (your ESP32 port)
7. Click Upload

---

## ⚙️ Configuration

### Environment Variables

**Backend (.env)**
```env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_USER=appliance_tracker
DB_PASSWORD=your_password
DB_NAME=appliance_tracker
JWT_SECRET=your_32_character_secret
FRONTEND_URL=http://localhost:5173
```

**Frontend (.env)**
```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5001
```

### Device Registration

Register each appliance via API or dashboard:

```bash
curl -X POST http://localhost:5000/api/devices/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Fan 1 - Main Office",
    "type": "fan",
    "location": "Building A, 3rd Floor",
    "esp32_id": "ESP32-001",
    "channel": 1,
    "current_threshold": 0.1
  }'
```

---

## 📱 Usage

### Dashboard

**View Real-Time Status:**
1. Navigate to `http://localhost:5173/dashboard`
2. See all devices with color-coded status
3. Green = Working, Red = Off, Yellow = Faulty

**Control Devices:**
- Click "Turn ON" / "Turn OFF" buttons
- Changes reflect within 5 seconds

**View Alerts:**
- Flashing yellow cards indicate faults
- Click for details
- Acknowledge after maintenance

### API Endpoints

**Authentication:**
```bash
POST /api/auth/login
{
  "username": "admin",
  "password": "admin123"
}
```

**Get All Devices:**
```bash
GET /api/devices
Authorization: Bearer <your_jwt_token>
```

**Control Device:**
```bash
POST /api/devices/5/control
{
  "relay_state": true  // true = ON, false = OFF
}
```

**Get Sensor History:**
```bash
GET /api/devices/5/history?hours=24
```

---

## 📚 API Documentation

Full API documentation available at: `/docs/API_DOCUMENTATION.md`

---

## 🐛 Troubleshooting

### ESP32 Won't Connect to WiFi
- **Check SSID/Password** in `config.h`
- **Ensure 2.4GHz WiFi** (ESP32 doesn't support 5GHz)
- **Check Serial Monitor** (115200 baud) for error messages

### Dashboard Not Updating
- **Verify WebSocket Connection:** Open browser console, look for Socket.IO connection
- **Check CORS Settings:** Ensure `FRONTEND_URL` in backend .env matches
- **Restart Backend:** `npm run dev`

### Yellow Status Not Triggering
- **Lower Threshold:** Edit device in database: `UPDATE devices SET current_threshold = 0.05 WHERE id = X;`
- **Check Sensor Wiring:** Verify ACS712 connections
- **Calibrate Sensors:** See `docs/HARDWARE_SETUP.md`

### Database Connection Failed
```bash
# Check MySQL is running
sudo service mysql status

# Reset password if needed
mysql -u root -p
ALTER USER 'appliance_tracker'@'localhost' IDENTIFIED BY 'new_password';
```

---

## 🤝 Contributing

Contributions welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

1. Fork the repository
2. Create feature branch: `git checkout -b feature/AmazingFeature`
3. Commit changes: `git commit -m 'Add AmazingFeature'`
4. Push to branch: `git push origin feature/AmazingFeature`
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Authors

- **Your Name** - *Initial work* - [@yourusername](https://github.com/yourusername)

See also the list of [contributors](https://github.com/yourusername/appliance-tracker/contributors).

---

## 🙏 Acknowledgments

- Al-Hikmah University Department of Computer Science
- Nigerian IoT Research Community
- Open-source contributors

---

## 📞 Support

- **Documentation**: [docs/](docs/)
- **Issues**: [GitHub Issues](https://github.com/mmtukut/appliance-tracker/issues)
- **Email**:  muhammadmuhammadtukur13@gmail.com

---

**Built with ❤️ for Nigerian Offices** 🇳🇬
