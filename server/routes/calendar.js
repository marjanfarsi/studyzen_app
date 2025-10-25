const express = require('express');
const router = express.Router();
const calendarController = require('../controllers/calendarController');

// Get tasks by date range
router.get('/tasks', calendarController.getTasksByDateRange);

// Get tasks by month
router.get('/month/:year/:month', calendarController.getTasksByMonth);

module.exports = router;