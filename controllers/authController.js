
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Register user
const signup = async (req, res, next) => {
    try {
        const { email, name, password } = req.body;

        // 1. Validate input
        if (!email || !name || !password) {
            const err = new Error('Name, email and password are required');
            err.statusCode = 400;
            return next(err);
        }

        // 2. Check if email already exists
        const existing = await User.findOne({ email });

        if (existing) {
            const err = new Error('Email already registered');
            err.statusCode = 400;
            return next(err);
        }

        // 3. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // 5. Send response
        res.status(201).json({
            success: true,
            message: 'Account created successfully',
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {
        next(err);
    }
};


// Login user
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // 1. Validate input
        if (!email || !password) {
            const err = new Error('Email and password are required');
            err.statusCode = 400;
            return next(err);
        }

        // 2. Find user and include password
        const user = await User.findOne({ email }).select('+password');

        if (!user) {
            const err = new Error('Invalid email or password');
            err.statusCode = 401;
            return next(err);
        }

        // 3. Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            const err = new Error('Invalid email or password');
            err.statusCode = 401;
            return next(err);
        }

        // 4. Generate JWT token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );

        // 5. Send response
        res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {
        next(err);
    }
};


// Get logged-in user
const getMe = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            data: req.user
        });

    } catch (err) {
        next(err);
    }
};


module.exports = {
    signup,
    login,
    getMe
};
