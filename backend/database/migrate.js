import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config({ path: path.join(path.dirname(fileURLToPath(import.meta.url)), '../.env') });

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function runMigration() {
    console.log('🔄 Starting Database Migration...');

    try {
        // First connect without database to create it
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            multipleStatements: true
        });

        const schemaPath = path.join(__dirname, '../../database/migrations/001_initial_schema.sql');
        const sql = fs.readFileSync(schemaPath, 'utf8');

        console.log('📝 Reading schema file...');
        await connection.query(sql);

        console.log('✅ Migration successful! Database is ready.');
        await connection.end();
    } catch (err) {
        console.error('❌ Migration failed:', err.message);
        process.exit(1);
    }
}

runMigration();
