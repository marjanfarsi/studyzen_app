const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

// POST /api/ai/analyze - Analyze homework
router.post('/analyze', aiController.analyzeHomework);

// POST /api/ai/check-rubric - Check against rubric
router.post('/check-rubric', aiController.checkRubric);

// GET /api/ai/resources - Get learning resources
router.get('/resources', aiController.getLearningResources);

// POST /api/ai/suggestions - Get improvement suggestions
router.post('/suggestions', aiController.getSuggestions);

module.exports = router;