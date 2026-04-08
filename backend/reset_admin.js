import bcrypt from 'bcrypt';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config({ path: path.join(path.dirname(fileURLToPath(import.meta.url)), '../.env') });

async function resetPassword() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3306,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'appliance_tracker'
    });

    const password = 'admin';
    const hash = await bcrypt.hash(password, 10);

    const [result] = await connection.execute(
        'UPDATE users SET password_hash = ? WHERE username = "admin"',
        [hash]
    );

    if (result.affectedRows > 0) {
        console.log('✅ Admin password reset to: admin');
    } else {
        console.log('❌ Admin user not found. Creating one...');
        await connection.execute(
            'INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)',
            ['admin', 'admin@appliancetracker.com', hash, 'admin']
        );
        console.log('✅ Admin user created with password: admin');
    }

    await connection.end();
}

resetPassword();
