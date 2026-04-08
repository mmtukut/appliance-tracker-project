-- Electrical Appliance Maintenance Tracking System - Database Schema
-- MySQL 8.0+ Required

CREATE DATABASE IF NOT EXISTS appliance_tracker 
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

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
) ENGINE=InnoDB;

-- Devices table  
CREATE TABLE devices (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    type ENUM('fan', 'bulb', 'other') NOT NULL,
    location VARCHAR(200),
    esp32_id VARCHAR(50) NOT NULL,
    channel INT NOT NULL CHECK (channel BETWEEN 1 AND 8),
    current_threshold DECIMAL(5,3) DEFAULT 0.100,
    status ENUM('GREEN', 'RED', 'YELLOW') DEFAULT 'RED',
    last_current DECIMAL(5,3) DEFAULT 0.000,
    relay_state BOOLEAN DEFAULT FALSE,
    last_seen TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_esp32_channel (esp32_id, channel),
    INDEX idx_status (status),
    INDEX idx_last_seen (last_seen)
) ENGINE=InnoDB;

-- Sensor readings (time-series data)
CREATE TABLE sensor_readings (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    device_id INT NOT NULL,
    current DECIMAL(5,3) NOT NULL,
    voltage DECIMAL(5,2) DEFAULT 220.0,
    power DECIMAL(7,2),
    relay_state BOOLEAN,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE,
    INDEX idx_device_timestamp (device_id, timestamp DESC),
    INDEX idx_timestamp (timestamp DESC)
) ENGINE=InnoDB;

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
    INDEX idx_created_at (created_at DESC),
    INDEX idx_acknowledged (acknowledged, created_at DESC)
) ENGINE=InnoDB;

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
    INDEX idx_device_performed (device_id, performed_at DESC)
) ENGINE=InnoDB;
