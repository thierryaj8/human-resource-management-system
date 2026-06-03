const auth = require('../middleware/auth');
const userController = require('../controller/userController');
const router = require('express').Router();

router.get('/', auth, userController.getAllUsers);
router.get('/:id', auth, userController.getUserById);

module.exports = router;