const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../db');

// Register Citizen
router.post('/register', async (req, res) => {
    try {
        const { Name, Email, Phone, City, Pincode, Password } = req.body;
        
        // Check if user exists
        const [existing] = await pool.query('SELECT * FROM CITIZEN WHERE Email = ?', [Email]);
        if (existing.length > 0) {
            return res.status(400).json({ error: 'Email already registered' });
        }

        const hashedPassword = await bcrypt.hash(Password, 10);
        
        const [result] = await pool.query(
            'INSERT INTO CITIZEN (Name, Email, Phone, City, Pincode, Password) VALUES (?, ?, ?, ?, ?, ?)',
            [Name, Email, Phone, City, Pincode, hashedPassword]
        );

        const token = jwt.sign(
            { id: result.insertId, email: Email, role: 'citizen' },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(201).json({ 
            message: 'Registration successful',
            token,
            user: { id: result.insertId, name: Name, email: Email, role: 'citizen' }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error during registration' });
    }
});

// Login (Citizen or Admin)
router.post('/login', async (req, res) => {
    try {
        const { Email, Password, Role } = req.body; // Role can be 'citizen' or 'admin'
        
        let user;
        let table = Role === 'admin' ? 'ADMIN' : 'CITIZEN';
        
        const [users] = await pool.query(`SELECT * FROM ${table} WHERE Email = ?`, [Email]);
        
        if (users.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        user = users[0];
        
        const isMatch = await bcrypt.compare(Password, user.Password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const idField = Role === 'admin' ? 'AdminID' : 'CitizenID';
        
        const token = jwt.sign(
            { id: user[idField], email: user.Email, role: Role },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            token,
            user: { id: user[idField], name: user.Name, email: user.Email, role: Role }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error during login' });
    }
});

module.exports = router;
