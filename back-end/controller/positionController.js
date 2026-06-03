const Position = require('../model/Position');

const positionController = {};

positionController.createPosition = async (req, res) => {
    const { posName, requiredQualification } = req.body;

    try {
        const position = await Position.create({ posName, requiredQualification });
        res.status(201).json(position);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

positionController.getAllPositions = async (req, res) => {
    try {
        const positions = await Position.find();
        res.status(200).json(positions);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

positionController.getPositionById = async (req, res) => {
    try {
        const position = await Position.findById(req.params.id);
        if (!position) {
            return res.status(404).json({ message: 'Position not found' });
        }
        res.status(200).json({ position });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

positionController.updatePosition = async (req, res) => {
    const { posName, requiredQualification } = req.body;

    try {
        const position = await Position.findByIdAndUpdate(
            req.params.id,
            { posName, requiredQualification },
            { new: true }
        );
        if (!position) {
            return res.status(404).json({ message: 'Position not found' });
        }
        res.status(200).json(position);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

positionController.deletePosition = async (req, res) => {
    try {
        const position = await Position.findByIdAndDelete(req.params.id);
        if (!position) {
            return res.status(404).json({ message: 'Position not found' });
        }
        res.status(200).json({ message: 'Position deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = positionController;