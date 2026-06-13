const express = require('express');
const router = express.Router();
const { saveResume, getUserHistory } = require('../controllers/resumeController');

router.post('/save', saveResume);
router.get('/history/:email', getUserHistory);

module.exports = router;