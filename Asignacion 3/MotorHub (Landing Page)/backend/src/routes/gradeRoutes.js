const express = require('express');
const router = express.Router();
const gradeController = require('../controllers/gradeController');
const { authenticateToken } = require('../middleware/auth');
const { validateRequired, validateGradeRange } = require('../middleware/validate');

router.use(authenticateToken);

router.get('/', gradeController.getAll);
router.get('/student/:estudiante_id', gradeController.getStudentSummary);
router.post('/', validateRequired(['estudiante_id', 'materia', 'nota']), validateGradeRange, gradeController.create);
router.put('/:id', validateGradeRange, gradeController.update);
router.delete('/:id', gradeController.delete);

module.exports = router;
