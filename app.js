
const express = require('express');

const app = express();

const profileRoutes = require('./routes/profileRoutes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

// Middleware
app.use(logger);
app.use(express.json());

// Routes
app.use('/api/profiles', profileRoutes);

// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Personal Portfolio Management API is running!'
    });
});

// Handle unknown routes
app.use((req, res, next) => {
    res.status(404).json({
        error: 'Not Found',
        message: `Route ${req.method} ${req.originalUrl} not found`
    });
});

// Centralized error handling
app.use(errorHandler);

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
