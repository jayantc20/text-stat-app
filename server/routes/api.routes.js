const express = require('express');
const router = express.Router();
const statsController = require('../controllers/stats.controller');
const uploadMiddleware = require('../middleware/upload.middleware');

router.post('/upload', uploadMiddleware, statsController.analyzeFile);

module.exports = router;