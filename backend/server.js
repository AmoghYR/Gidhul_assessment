const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parses incoming JSON requests

// Basic Route for testing
app.get('/', (req, res) => {
    res.send('Gisul API is running...');
});
// ... existing imports

// Basic Route for testing
app.get('/', (req, res) => {
    res.send('Gisul API is running...');
});
// ... [previous server.js code]

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
// --- ADD THIS LINE ---
app.use('/api/enrollments', require('./routes/enrollmentRoutes'));

// ... [mongoose connection and app.listen]
// --- ADD THIS LINE ---
app.use('/api/auth', require('./routes/authRoutes'));

// ... Database connection and app.listen
app.use('/api/auth', require('./routes/authRoutes'));
// --- ADD THIS LINE ---
app.use('/api/courses', require('./routes/courseRoutes'));
// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected successfully'))
    .catch((err) => console.log('DB Connection Error: ', err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

