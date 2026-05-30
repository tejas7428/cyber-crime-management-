const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { initializeSchema } = require('./db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const complaintRoutes = require('./routes/complaints');
const caseRoutes = require('./routes/cases');
const adminRoutes = require('./routes/admin');

app.use('/api', authRoutes);
app.use('/api', complaintRoutes);
app.use('/api', caseRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5000;

// Initialize DB and start server
const startServer = async () => {
    // Only start server, we will handle DB initialization gracefully
    // to prevent crashes if MySQL is not running
    try {
        await initializeSchema();
    } catch (e) {
        console.log("Could not initialize database schema automatically. Ensure MySQL is running and database exists.");
    }
    
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
