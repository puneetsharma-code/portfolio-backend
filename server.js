
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const connectDB = require('./config/db');

const app = express();

// Allow requests from all origins
app.use(cors());

// Handle preflight requests
app.options(/.*/, cors());

// Middleware
app.use(express.json({ limit: '10mb' }));

// Static uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API routes
app.use('/api', require('./routes'));

// Health check
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Portfolio API is running successfully!'
    });
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
});

// Database connection and server start
connectDB()
    .then(() => {
        const PORT = process.env.PORT || 5000;

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`MongoDB connected`);
            console.log(`API running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Database connection failed:', error);
        process.exit(1);
    });
