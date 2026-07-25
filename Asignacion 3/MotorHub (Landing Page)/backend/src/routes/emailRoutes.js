const express = require('express');
const router = express.Router();
const emailController = require('../controllers/emailController');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken);

router.post('/send-report', emailController.sendReport);
router.post('/send-bulk', emailController.sendBulk);

module.exports = router;
