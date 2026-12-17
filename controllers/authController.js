
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Admin Login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const u = await User.findOne({ email: email.toLowerCase() });

        if (!u || !(await u.match(password))) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        res.json({
            token: jwt.sign(
                { id: u._id },
                process.env.JWT_SECRET,
                { expiresIn: '7d' }
            ),
            email: u.email
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Admin Profile
exports.profile = (req, res) => res.json(req.user);

// Change Admin Password
exports.changePassword = async (req, res) => {
    try {
        const body = req.body || {};
        const {
            currentPassword,
            newPassword,
            confirmPassword
        } = body;

        if (
            typeof currentPassword !== 'string' ||
            typeof newPassword !== 'string' ||
            typeof confirmPassword !== 'string' ||
            !currentPassword ||
            !newPassword ||
            !confirmPassword
        ) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        if (
            newPassword.length < 8 ||
            Buffer.byteLength(newPassword, 'utf8') > 72
        ) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters and no more than 72 UTF-8 bytes'
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                message: 'New passwords do not match'
            });
        }

        // Fetch user with password hash
        const user = await User.findById(req.user._id);

        if (!user || !(await user.match(currentPassword))) {
            return res.status(401).json({
                message: 'Current password is incorrect'
            });
        }

        if (await user.match(newPassword)) {
            return res.status(400).json({
                message: 'New password must be different'
            });
        }

        // Update password
        user.password = newPassword;
        await user.save();

        return res.json({
            success: true,
            message: 'Password changed successfully'
        });

    } catch (error) {
        console.error('Change password error:', error);

        return res.status(500).json({
            message: 'Unable to change password'
        });
    }
};
