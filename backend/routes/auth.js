const express = require('express');
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Event = require('../models/Event');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Signup
router.post('/signup', [
  body('name').trim().isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters'),
  body('email').isEmail().withMessage('Invalid email format'),
  body('username')
    .isLength({ min: 3, max: 20 })
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username must be 3-20 characters and can only contain alphanumeric characters and underscores'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('role').optional().isIn(['participant', 'viewer']).withMessage('Role must be either "participant" or "viewer"')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, email, username, password, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: {
          message: existingUser.email === email ? 'Email already registered' : 'Username already taken',
          code: 'DUPLICATE_USER'
        }
      });
    }

    // Get current event (assuming single event for V1)
    let event = await Event.findOne().sort({ createdAt: -1 });

    // Create new event if none exists
    if (!event) {
      const drawDateTime = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now
      event = new Event({
        title: 'Secret Santa',
        organizerId: null, // Will be set by first user
        drawDateTime,
        participants: []
      });
    }

    // Create new user - will set role in next step
    const user = new User({
      name,
      email,
      username,
      password,
      eventId: event._id
    });

    // Determine if this is the first user
    const isFirstUser = !event.organizerId;

    // Set role: First user becomes admin regardless of submitted role
    if (isFirstUser) {
      user.role = 'admin';
    } else {
      user.role = role || 'participant';
    }

    await user.save();

    // Set organizer if first user
    if (isFirstUser) {
      event.organizerId = user._id;
    }

    // Add user to event participants
    if (!event.participants.includes(user._id)) {
      event.participants.push(user._id);
    }
    await event.save();

    // Generate token with role included
    const token = jwt.sign(
      { userId: user._id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '24h' }
    );

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role
      },
      isFirstUser
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

// Login
router.post('/login', [
  body('username').notEmpty().withMessage('Username is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { username, password } = req.body;

    // Find user and get password field
    const user = await User.findOne({ username }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        error: { message: 'Invalid username or password', code: 'AUTH_INVALID' }
      });
    }

    // Generate token with role included
    const token = jwt.sign(
      { userId: user._id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '24h' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

// Get current user
router.get('/me', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role,
        isOnline: user.isOnline
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

module.exports = router;
