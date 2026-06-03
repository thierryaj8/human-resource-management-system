const auth = require('../middleware/auth');
const authController = require('../controller/authController');
const router = require('express').Router();

router.post('/login', authController.login);
router.get('/logout', auth, authController.logout);
router.get('/profile', auth, authController.currentUser);
router.put('/avatar', auth, authController.updateAvatar);

module.exports = router;
