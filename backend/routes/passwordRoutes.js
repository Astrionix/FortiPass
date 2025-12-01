const express = require('express');
const router = express.Router();
const { analyzePassword, getAnalytics } = require('../controllers/passwordController');

router.post('/check-strength', analyzePassword);
router.get('/analytics', getAnalytics);

module.exports = router;
