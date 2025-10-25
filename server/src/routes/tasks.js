const express = require('express');
const { body } = require('express-validator');
const taskController = require('../controllers/taskController');
const auth = require('../middleware/auth');

const router = express.Router();

// Validation middleware
const taskValidation = [
  body('title').notEmpty().trim(),
  body('description').optional().trim(),
  body('course').optional().trim(),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('dueDate').optional().isISO8601(),
  body('estimatedTime').optional().isInt({ min: 0 }),
  body('tags').optional().isArray()
];

// Routes - no authentication required
router.get('/', taskController.getAllTasks);
router.get('/:id', taskController.getTask);
router.post('/', taskValidation, taskController.createTask);
router.put('/:id', taskValidation, taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.patch('/:id/toggle', taskController.toggleTaskComplete);

module.exports = router;