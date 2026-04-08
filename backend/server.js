// Electrical Appliance Maintenance Tracking System - Backend Server
// Node.js + Express + MySQL

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const httpServer = createServer(app);
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  process.env.FRONTEND_URL,
  'https://studio-6084005125-75144.web.app'
];

const io = new Server(httpServer, {
  cors: {
    origin: allowedOrigins,
    methods: ['GET', 'POST'],
  },
});

app.use(helmet());
app.use(cors({ origin: allowedOrigins }));
app.use(morgan('dev'));
app.use(express.json());

// Simple health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Appliance Tracker API is running!',
    timestamp: new Date().toISOString(),
  });
});

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from './config/database.js';

app.get('/api/init-db', async (req, res) => {
  try {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const schemaPath = path.join(__dirname, 'schema.sql');
    const sql = fs.readFileSync(schemaPath, 'utf8');

    // Split statements by semicolon and execute individually to avoid multipleStatements limitations
    const statements = sql.split(';').filter(stmt => stmt.trim() !== '');
    for (let stmt of statements) {
      await pool.query(stmt);
    }

    res.json({ success: true, message: 'Database schema created successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// API routes
import authRouter from './api/auth.js';
import devicesRouter from './api/devices.js';
import sensorsRouter from './api/sensors.js';
import alertsRouter from './api/alerts.js';

app.use('/api/auth', authRouter);
app.use('/api/devices', devicesRouter);
app.use('/api/sensor-data', sensorsRouter);
app.use('/api/alerts', alertsRouter);

// WebSocket connection handling
io.on('connection', (socket) => {
  console.log('✅ Client connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('❌ Client disconnected:', socket.id);
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: err.message || 'Something went wrong',
    },
  });
});

// Start server
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health\n`);
});

// Export for testing
export { app, io };
