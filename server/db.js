const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Setup function to initialize schema if it doesn't exist
const initializeSchema = async () => {
    try {
        const connection = await pool.getConnection();
        
        // Create tables according to schema
        await connection.query(`
            CREATE TABLE IF NOT EXISTS CITIZEN (
                CitizenID INT AUTO_INCREMENT PRIMARY KEY,
                Name VARCHAR(255) NOT NULL,
                Email VARCHAR(255) UNIQUE NOT NULL,
                Phone VARCHAR(20),
                City VARCHAR(100),
                Pincode VARCHAR(10),
                Password VARCHAR(255) NOT NULL
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS ADMIN (
                AdminID INT AUTO_INCREMENT PRIMARY KEY,
                Name VARCHAR(255) NOT NULL,
                Email VARCHAR(255) UNIQUE NOT NULL,
                Password VARCHAR(255) NOT NULL
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS OFFICER (
                OfficerID INT AUTO_INCREMENT PRIMARY KEY,
                Name VARCHAR(255) NOT NULL,
                OfficerRank VARCHAR(100),
                Phone VARCHAR(20),
                AdminID INT,
                FOREIGN KEY (AdminID) REFERENCES ADMIN(AdminID)
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS COMPLAINT (
                ComplaintID INT AUTO_INCREMENT PRIMARY KEY,
                CitizenID INT,
                ComplaintType VARCHAR(100) NOT NULL,
                Description TEXT NOT NULL,
                DateFiled DATETIME DEFAULT CURRENT_TIMESTAMP,
                Status VARCHAR(50) DEFAULT 'Pending',
                FOREIGN KEY (CitizenID) REFERENCES CITIZEN(CitizenID)
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS CASES (
                CaseID INT AUTO_INCREMENT PRIMARY KEY,
                ComplaintID INT UNIQUE,
                OfficerID INT,
                AdminID INT,
                StartDate DATETIME DEFAULT CURRENT_TIMESTAMP,
                CaseStatus VARCHAR(50) DEFAULT 'Open',
                FOREIGN KEY (ComplaintID) REFERENCES COMPLAINT(ComplaintID),
                FOREIGN KEY (OfficerID) REFERENCES OFFICER(OfficerID),
                FOREIGN KEY (AdminID) REFERENCES ADMIN(AdminID)
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS STATUS_RECORD (
                StatusID INT AUTO_INCREMENT PRIMARY KEY,
                CaseID INT,
                StatusText TEXT NOT NULL,
                UpdateDate DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (CaseID) REFERENCES CASES(CaseID)
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS AUDIT_LOG (
                AuditID INT AUTO_INCREMENT PRIMARY KEY,
                CaseID INT,
                Action VARCHAR(255) NOT NULL,
                ActionDate DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (CaseID) REFERENCES CASES(CaseID)
            )
        `);

        console.log('Database schema initialized successfully');
        
        // Insert default admin if not exists
        const [admins] = await connection.query('SELECT * FROM ADMIN LIMIT 1');
        if (admins.length === 0) {
            const bcrypt = require('bcryptjs');
            const hashedPassword = await bcrypt.hash('admin123', 10);
            await connection.query(
                'INSERT INTO ADMIN (Name, Email, Password) VALUES (?, ?, ?)',
                ['System Admin', 'admin@cyberportal.gov', hashedPassword]
            );
            console.log('Default admin created (admin@cyberportal.gov / admin123)');
        }

        connection.release();
    } catch (error) {
        console.error('Error initializing database schema:', error);
    }
};

module.exports = { pool, initializeSchema };
