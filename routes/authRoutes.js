
const express = require('express');
const router = express.Router();

const {
    signup,
    login,
    getMe
} = require('../controllers/authController');

const { protect } = require('../middleware/auth');

// Signup
router.post('/register', signup);

// Login
router.post('/login', login);

// Get logged-in user
router.get('/me', protect, getMe);

module.exports = router;
