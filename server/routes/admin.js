const express = require('express');
const router = express.Router();
const { pool } = require('../db');
const jwt = require('jsonwebtoken');

// Middleware to verify admin token
const verifyAdminToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(403).json({ error: 'No token provided' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== 'admin') {
            return res.status(403).json({ error: 'Requires admin role' });
        }
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
};

// Apply to all admin routes
router.use(verifyAdminToken);

// Get Dashboard Stats
router.get('/dashboard-stats', async (req, res) => {
    try {
        const [[{ totalComplaints }]] = await pool.query('SELECT COUNT(*) as totalComplaints FROM COMPLAINT');
        const [[{ activeCases }]] = await pool.query('SELECT COUNT(*) as activeCases FROM CASES WHERE CaseStatus != "Closed"');
        const [[{ closedCases }]] = await pool.query('SELECT COUNT(*) as closedCases FROM CASES WHERE CaseStatus = "Closed"');
        
        res.json({ totalComplaints, activeCases, closedCases });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

// Get all complaints with citizen details
router.get('/complaints', async (req, res) => {
    try {
        const [complaints] = await pool.query(`
            SELECT c.*, cit.Name as CitizenName, cit.Email as CitizenEmail 
            FROM COMPLAINT c
            JOIN CITIZEN cit ON c.CitizenID = cit.CitizenID
            ORDER BY c.DateFiled DESC
        `);
        res.json(complaints);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch complaints' });
    }
});

// Get officers
router.get('/officers', async (req, res) => {
    try {
        const [officers] = await pool.query('SELECT * FROM OFFICER');
        res.json(officers);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch officers' });
    }
});

// Assign a case to an officer
router.post('/assign-case', async (req, res) => {
    const connection = await pool.getConnection();
    try {
        const { ComplaintID, OfficerID } = req.body;
        const AdminID = req.user.id;

        await connection.beginTransaction();

        // Check if case already exists for this complaint
        const [existing] = await connection.query('SELECT * FROM CASES WHERE ComplaintID = ?', [ComplaintID]);
        if (existing.length > 0) {
            await connection.rollback();
            return res.status(400).json({ error: 'Case already assigned' });
        }

        // Insert into CASES
        const [caseResult] = await connection.query(
            'INSERT INTO CASES (ComplaintID, OfficerID, AdminID, CaseStatus) VALUES (?, ?, ?, ?)',
            [ComplaintID, OfficerID, AdminID, 'Assigned']
        );
        const CaseID = caseResult.insertId;

        // Update COMPLAINT status
        await connection.query('UPDATE COMPLAINT SET Status = "Assigned" WHERE ComplaintID = ?', [ComplaintID]);

        // Insert STATUS_RECORD
        await connection.query(
            'INSERT INTO STATUS_RECORD (CaseID, StatusText) VALUES (?, ?)',
            [CaseID, 'Case assigned to officer']
        );

        // Insert AUDIT_LOG
        await connection.query(
            'INSERT INTO AUDIT_LOG (CaseID, Action) VALUES (?, ?)',
            [CaseID, `Admin assigned Case ${CaseID} to Officer ${OfficerID}`]
        );

        await connection.commit();
        res.status(200).json({ message: 'Case assigned successfully' });
    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ error: 'Failed to assign case' });
    } finally {
        connection.release();
    }
});

// Update Case Status
router.put('/update-status', async (req, res) => {
    const connection = await pool.getConnection();
    try {
        const { CaseID, Status, StatusText } = req.body;

        await connection.beginTransaction();

        // Update case status
        await connection.query('UPDATE CASES SET CaseStatus = ? WHERE CaseID = ?', [Status, CaseID]);

        // If closed, update complaint status too
        if (Status === 'Closed') {
            const [cases] = await connection.query('SELECT ComplaintID FROM CASES WHERE CaseID = ?', [CaseID]);
            if (cases.length > 0) {
                await connection.query('UPDATE COMPLAINT SET Status = "Closed" WHERE ComplaintID = ?', [cases[0].ComplaintID]);
            }
        }

        // Add to status history
        await connection.query(
            'INSERT INTO STATUS_RECORD (CaseID, StatusText) VALUES (?, ?)',
            [CaseID, StatusText]
        );

        // Add audit log
        await connection.query(
            'INSERT INTO AUDIT_LOG (CaseID, Action) VALUES (?, ?)',
            [CaseID, `Case status updated to ${Status}: ${StatusText}`]
        );

        await connection.commit();
        res.status(200).json({ message: 'Status updated successfully' });
    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ error: 'Failed to update status' });
    } finally {
        connection.release();
    }
});

// Get Audit Log
router.get('/audit-log', async (req, res) => {
    try {
        const [logs] = await pool.query('SELECT * FROM AUDIT_LOG ORDER BY ActionDate DESC');
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch audit logs' });
    }
});

module.exports = router;
