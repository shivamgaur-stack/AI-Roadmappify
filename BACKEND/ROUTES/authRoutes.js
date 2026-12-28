const express = require('express');
const router = express.Router();
const authController = require('../CONTROLLER/authController');
const authenticateToken = require('../MIDDLEWARE/authMiddleware');

router.post('/signup', authController.signup);
router.post('/login', authController.login);
router.get('/me', authenticateToken, authController.getMe);

module.exports = router;
