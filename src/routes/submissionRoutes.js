const express = require('express');
const router = express.Router();
const { submitCode, runCode } = require('../controllers/submissionController');

// Run code (test without saving)
router.post('/run', runCode);

// Submit code (save submission)
router.post('/', submitCode);

module.exports = router;