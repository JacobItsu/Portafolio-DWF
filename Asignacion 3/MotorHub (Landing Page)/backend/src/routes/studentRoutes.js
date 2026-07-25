const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { authenticateToken } = require('../middleware/auth');
const { validateRequired } = require('../middleware/validate');

router.use(authenticateToken);

router.get('/', studentController.getAll);
router.get('/:id', studentController.getById);
router.post('/', validateRequired(['nombre', 'email']), studentController.create);
router.put('/:id', studentController.update);
router.delete('/:id', studentController.delete);

module.exports = router;
