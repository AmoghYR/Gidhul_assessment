const jwt = require('jsonwebtoken');
const User = require('../models/user.js');

// Protect routes — verify JWT token
const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');

            if (!req.user) {
                return res.status(401).json({ message: 'Not authorized, user not found' });
            }

            return next();
        } catch (error) {
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    // No token present
    return res.status(401).json({ message: 'Not authorized, no token' });
};

// Admin-only guard — case-insensitive role check
const admin = (req, res, next) => {
    if (req.user && req.user.role?.toLowerCase() === 'admin') {
        return next();
    }
    return res.status(403).json({ message: 'Not authorized as an admin' });
};

module.exports = { protect, admin };