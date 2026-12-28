const express = require('express');
const router = express.Router();
const roadmapController = require('../CONTROLLER/roadmapController');
const authenticateToken = require('../MIDDLEWARE/authMiddleware');

router.post('/generate', authenticateToken, roadmapController.generateRoadmap);
router.post('/', authenticateToken, roadmapController.saveRoadmap);
router.get('/', authenticateToken, roadmapController.getRoadmaps);
router.delete('/:id', authenticateToken, roadmapController.deleteRoadmap);

module.exports = router;
