const express = require('express');
const router = express.Router();
const improvementController = require('../controllers/improvementController');
const { authenticateToken } = require('../middleware/auth');
const { validateRequired } = require('../middleware/validate');

router.use(authenticateToken);

router.get('/', improvementController.getAll);
router.post('/', validateRequired(['estudiante_id', 'materia', 'aspecto']), improvementController.create);
router.put('/:id', improvementController.update);
router.delete('/:id', improvementController.delete);

module.exports = router;
