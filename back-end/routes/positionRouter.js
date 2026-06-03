const positionController = require('../controller/positionController');
const auth = require('../middleware/auth');
const router = require('express').Router();

const { createPosition, getAllPositions, getPositionById, updatePosition, deletePosition } = positionController;
    router.post('/positions', auth, createPosition);
    router.get('/positions', auth, getAllPositions);
    router.get('/positions/:id', auth, getPositionById);
    router.put('/positions/:id', auth, updatePosition);
    router.delete('/positions/:id', auth, deletePosition);

    module.exports = router;