const authController = {};
const User = require('../model/User');

authController.login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        req.session.userId = user._id;
        res.status(200).json({ message: 'Login successful' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

authController.logout = (req, res) => {
    req.session.destroy(err => {
        if (err) return res.status(500).json({ message: 'Server error' });
        res.status(200).json({ message: 'Logout successful' });
    });
};

authController.currentUser = async (req, res) => {
    try {
        const user = await User.findById(req.session.userId).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json({ user });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

authController.updateAvatar = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.session.userId,
            { avatar: req.body.avatar },
            { new: true }
        ).select('-password');
        res.json({ user });
    } catch { res.status(500).json({ message: 'Server error' }); }
};

module.exports = authController;
