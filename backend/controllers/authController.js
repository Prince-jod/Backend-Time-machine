const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { sendPasswordResetEmail } = require('../services/emailService');

// ================= REGISTER =================

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate input
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        // Check existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'User already exists'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Registration error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Registration failed'
        });
    }
};


// ================= LOGIN =================

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Login failed'
        });
    }
};

// ================= FORGOT PASSWORD =================

const forgotPassword = async (req, res) => {

    try {
        console.log('Forgot password request received:', req.body);
        const { email } = req.body;

        // 1. Validate email
        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required'
            });
        }

        // 2. Find user
        const user = await User.findOne({ email });
console.log('User found for email:', user ? user.email : 'No user found');
        // Same answer whether or not the email exists, so nobody can use this
        // form to find out which emails are registered.
        const genericResponse = {
            success: true,
            message: 'If an account exists for that email, a reset link has been sent.'
        };

        if (!user) {
            return res.status(200).json(genericResponse);
        }

        // 3. Generate random token
        const resetToken = crypto.randomBytes(32).toString('hex');

        // 4. Hash token (only the hash is stored in the database)
        const hashedToken = crypto
            .createHash('sha256')
            .update(resetToken)
            .digest('hex');

        // 5. Save hashed token and expiry
        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;
        await user.save();

        // 6. Email the reset link (the plain token is never returned in the API response)
        try {
            await sendPasswordResetEmail({
                to: user.email,
                name: user.name,
                resetToken
            });
        } catch (emailError) {
            console.error('Reset email failed:', emailError.message);

            // Remove the unusable token so it cannot linger in the database
            user.resetPasswordToken = null;
            user.resetPasswordExpires = null;
            await user.save();

            return res.status(500).json({
                success: false,
                message: 'Could not send the reset email. Please try again later.'
            });
        }

        return res.status(200).json(genericResponse);

    } catch (error) {
        console.error('Forgot password error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Something went wrong'
        });
    }
};

// ================= RESET PASSWORD =================

const resetPassword = async (req, res) => {
    try {
        const { token, newPassword } = req.body;

        // 1. Validate input
        if (!token || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Token and new password are required'
            });
        }

        // 2. Validate password length
        if (newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 8 characters'
            });
        }

        // 3. Hash received token
        const hashedToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        // 4. Find user with valid token
        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'Invalid or expired reset token'
            });
        }

        // 5. Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // 6. Update password
        user.password = hashedPassword;

        // 7. Clear reset token
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;

        await user.save();

        return res.status(200).json({
            success: true,
            message: 'Password reset successful'
        });

    } catch (error) {
        console.error('Reset password error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Password reset failed'
        });
    }
};

module.exports = { registerUser, loginUser, forgotPassword, resetPassword };