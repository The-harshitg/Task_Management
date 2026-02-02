const express = require('express');
const router = express.Router();
const authRoutes = require('./authRoutes');
const taskRoutes = require('./taskRoutes');

// API v1 routes
router.use('/auth', authRoutes);
router.use('/tasks', taskRoutes);

module.exports = router;
