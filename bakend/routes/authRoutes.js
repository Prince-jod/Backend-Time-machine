const express = require('express');
const {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword
} = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Register
router.post('/register', registerUser);

// Login
router.post('/login', loginUser);

router.post('/forgot-password', forgotPassword);

router.post('/reset-password', resetPassword);

router.get('/profile', authMiddleware, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Protected route accessed successfully',
        user: req.user
    });
});

module.exports = router;