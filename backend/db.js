const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
};

let db;

const initializeDb = async () => {
    try {
        // Create connection without DB first
        const connection = await mysql.createConnection(dbConfig);

        // Create database if it doesn't exist (using query instead of execute to avoid prepared statement protocol)
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);

        // Use the database
        await connection.query(`USE \`${process.env.DB_NAME}\``);

        // Create Students table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS students (
                id INT AUTO_INCREMENT PRIMARY KEY,
                firstname VARCHAR(100) NOT NULL,
                lastname VARCHAR(100) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                phone VARCHAR(20) NOT NULL,
                level VARCHAR(10) NOT NULL
            )
        `);

        // Create Companies table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS companies (
                id INT AUTO_INCREMENT PRIMARY KEY,
                company_name VARCHAR(150) NOT NULL,
                address VARCHAR(150) NOT NULL,
                supervisor_name VARCHAR(150) NOT NULL,
                supervisor_phone VARCHAR(20) NOT NULL
            )
        `);

        // Create Internships table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS internships (
                id INT AUTO_INCREMENT PRIMARY KEY,
                student_id INT NOT NULL,
                company_id INT NOT NULL,
                start_date DATE NOT NULL,
                end_date DATE NOT NULL,
                status VARCHAR(50) NOT NULL,
                FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
                FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
            )
        `);

        console.log('Database and tables initialized successfully.');

        // Return the connection to be used by the app
        return connection;
    } catch (error) {
        console.error('Error initializing database:', error.message);
        throw error;
    }
};

// Export a proxy or a way to get the connection once initialized
const dbProxy = {
    execute: async (...args) => {
        if (!db) db = await initializeDb();
        return db.execute(...args);
    },
    query: async (...args) => {
        if (!db) db = await initializeDb();
        return db.query(...args);
    }
};

module.exports = dbProxy;
