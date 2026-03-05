import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

async function setupDB() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
        });

        console.log('Connected to MySQL server.');

        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
        console.log(`Database ${process.env.DB_NAME} created or already exists.`);

        await connection.query(`USE \`${process.env.DB_NAME}\`;`);

        // Drop existing users table for cleanliness (optional, but good for this migration)
        await connection.query('DROP TABLE IF EXISTS users;');
        console.log('Dropped old "users" table.');

        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(150) UNIQUE NOT NULL,
                slug VARCHAR(150) UNIQUE NOT NULL,
                description TEXT,
                price DECIMAL(10, 2) NOT NULL,
                stock INT DEFAULT 0,
                category VARCHAR(50),
                image VARCHAR(255),
                is_active BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                CHECK (stock >= 0),
                CHECK (price >= 0),
                INDEX idx_products_name (name),
                INDEX idx_products_slug (slug),
                INDEX idx_products_category (category),
                INDEX idx_products_is_active (is_active)
            )
        `;
        await connection.query(createTableQuery);
        console.log('Table "products" created successfully.');

        await connection.end();
    } catch (error) {
        console.error('Error setting up database:', error);
        process.exit(1);
    }
}

setupDB();
