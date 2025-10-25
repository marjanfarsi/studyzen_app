const express = require('express');
const router = express.Router();
const studyGroupController = require('../controllers/studyGroupController');

// Get all study groups
router.get('/', studyGroupController.getAllGroups);

// Get a single study group
router.get('/:id', studyGroupController.getGroup);

// Create a new study group
router.post('/', studyGroupController.createGroup);

// Update a study group
router.put('/:id', studyGroupController.updateGroup);

// Delete a study group
router.delete('/:id', studyGroupController.deleteGroup);

// Join a study group
router.post('/:id/join', studyGroupController.joinGroup);

module.exports = router;