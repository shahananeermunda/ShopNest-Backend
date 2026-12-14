
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes using JWT
const protect = async (req, res, next) => {
    try {

        // 1. Check whether the Bearer token is received
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            const err = new Error('No token, authorization denied');
            err.statusCode = 401;
            return next(err);
        }

        // 2. Extract token from "Bearer <token>"
        const token = authHeader.split(' ')[1];

        // 3. Verify JWT token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 4. Find user using ID from decoded token
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            const err = new Error('User no longer exists');
            err.statusCode = 401;
            return next(err);
        }

        // 5. Attach user details to request
        req.user = user;

        // 6. Move to next middleware or controller
        next();

    } catch (err) {

        // Handle invalid token
        if (err.name === 'JsonWebTokenError') {
            err.message = 'Invalid token';
            err.statusCode = 401;
        }

        // Handle expired token
        else if (err.name === 'TokenExpiredError') {
            err.message = 'Token has expired, please log in again';
            err.statusCode = 401;
        }

        next(err);
    }
};


// Allow only admin users
const adminOnly = (req, res, next) => {

    if (req.user && req.user.role === 'admin') {
        return next();
    }

    const err = new Error('Denied, admin only');
    err.statusCode = 403;

    next(err);
};


// Allow specific user roles
const authorize = (...roles) => {

    return (req, res, next) => {

        // Check whether user's role is allowed
        if (!req.user || !roles.includes(req.user.role)) {

            const err = new Error(
                'You are not authorized to access this resource'
            );

            err.statusCode = 403;
            return next(err);
        }

        next();
    };
};


// Export middleware functions
module.exports = {
    protect,
    adminOnly,
    authorize
};
