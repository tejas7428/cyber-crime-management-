const express = require('express');
const router = express.Router();
const { pool } = require('../db');

// Track a case publicly by ID
router.get('/case/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const [cases] = await pool.query(
            `SELECT c.*, cmp.ComplaintType, cmp.Description, cmp.DateFiled
             FROM CASES c
             JOIN COMPLAINT cmp ON c.ComplaintID = cmp.ComplaintID
             WHERE c.CaseID = ? OR cmp.ComplaintID = ?`,
            [id, id]
        );

        if (cases.length === 0) {
            return res.status(404).json({ error: 'Case not found' });
        }

        const caseData = cases[0];

        // Get status records
        const [statusRecords] = await pool.query(
            'SELECT * FROM STATUS_RECORD WHERE CaseID = ? ORDER BY UpdateDate DESC',
            [caseData.CaseID]
        );

        res.json({
            ...caseData,
            statusHistory: statusRecords
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch case details' });
    }
});

module.exports = router;
