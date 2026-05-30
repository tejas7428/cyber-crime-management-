const express = require('express');
const router = express.Router();
const { pool } = require('../db');
const jwt = require('jsonwebtoken');

// Middleware to verify citizen token
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(403).json({ error: 'No token provided' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
};

// File a complaint
router.post('/complaint', verifyToken, async (req, res) => {
    try {
        const { ComplaintType, Description } = req.body;
        const CitizenID = req.user.id;

        const [result] = await pool.query(
            'INSERT INTO COMPLAINT (CitizenID, ComplaintType, Description) VALUES (?, ?, ?)',
            [CitizenID, ComplaintType, Description]
        );

        res.status(201).json({ 
            message: 'Complaint filed successfully',
            complaintId: result.insertId 
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to file complaint' });
    }
});

// Get user's complaints
router.get('/complaints', verifyToken, async (req, res) => {
    try {
        const CitizenID = req.user.id;
        const [complaints] = await pool.query(
            'SELECT * FROM COMPLAINT WHERE CitizenID = ? ORDER BY DateFiled DESC',
            [CitizenID]
        );
        res.json(complaints);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch complaints' });
    }
});

module.exports = router;
