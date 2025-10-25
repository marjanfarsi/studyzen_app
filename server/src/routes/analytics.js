const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

// Get overall statistics
router.get('/stats', analyticsController.getStats);

// Get productivity trends
router.get('/trends', analyticsController.getProductivityTrends);

// Get course-wise statistics
router.get('/course-stats', analyticsController.getCourseStats);

module.exports = router;