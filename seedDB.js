import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import slugify from 'slugify';
dotenv.config();

const dummyProducts = [
    { name: 'Wireless Headphones', description: 'Noise-cancelling over-ear headphones.', price: 199.99, stock: 50, category: 'Electronics', is_active: true },
    { name: 'Ergonomic Office Chair', description: 'Comfortable chair with lumbar support.', price: 149.50, stock: 20, category: 'Furniture', is_active: true },
    { name: 'Mechanical Keyboard', description: 'RGB backlit mechanical keyboard with blue switches.', price: 89.99, stock: 100, category: 'Electronics', is_active: true },
    { name: 'Yoga Mat', description: 'Eco-friendly non-slip yoga mat.', price: 29.00, stock: 200, category: 'Fitness', is_active: true },
    { name: 'Smart Coffee Maker', description: 'Programmable coffee maker with app control.', price: 125.00, stock: 15, category: 'Home Appliances', is_active: false }
];

async function seedDB() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        console.log('Connected to MySQL server.');

        for (const product of dummyProducts) {
            const slug = slugify(product.name, { lower: true, strict: true });
            const query = 'INSERT IGNORE INTO products (name, slug, description, price, stock, category, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)';
            const values = [product.name, slug, product.description, product.price, product.stock, product.category, product.is_active];
            await connection.query(query, values);
        }

        console.log('Successfully inserted dummy data into products table.');
        await connection.end();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seedDB();
