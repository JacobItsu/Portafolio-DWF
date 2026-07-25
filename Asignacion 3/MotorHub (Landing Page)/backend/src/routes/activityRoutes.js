const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');
const { authenticateToken } = require('../middleware/auth');
const { validateRequired } = require('../middleware/validate');

router.use(authenticateToken);

router.get('/', activityController.getAll);
router.post('/', validateRequired(['nombre', 'materia']), activityController.create);
router.put('/:id', activityController.update);
router.delete('/:id', activityController.delete);

module.exports = router;
