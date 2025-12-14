const express = require('express');
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const User = require('../models/User');
const Event = require('../models/Event');
const { authenticate } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Signup with optional profile picture
router.post('/signup', upload.single('profilePicture'), async (req, res) => {
  try {
    // Manual validation since we're using multipart/form-data
    const { name, email, username, password, role } = req.body;
    const errors = [];

    if (!name || name.length < 2 || name.length > 50) {
      errors.push({ msg: 'Name must be 2-50 characters', path: 'name' });
    }
    if (!email || !/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      errors.push({ msg: 'Invalid email format', path: 'email' });
    }
    if (!username || username.length < 3 || username.length > 20 || !/^[a-zA-Z0-9_]+$/.test(username)) {
      errors.push({ msg: 'Username must be 3-20 characters and can only contain alphanumeric characters and underscores', path: 'username' });
    }
    if (!password || password.length < 8) {
      errors.push({ msg: 'Password must be at least 8 characters', path: 'password' });
    }
    if (role && !['participant', 'viewer'].includes(role)) {
      errors.push({ msg: 'Role must be either "participant" or "viewer"', path: 'role' });
    }

    if (errors.length > 0) {
      // Delete uploaded file if validation fails
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(400).json({ success: false, errors });
    }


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
      eventId: event._id,
      profilePicture: req.file ? `/uploads/profiles/${req.file.filename}` : null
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
        role: user.role,
        profilePicture: user.profilePicture
      },
      isFirstUser
    });
  } catch (error) {
    // Delete uploaded file if signup fails
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (e) {
        console.error('Error deleting file:', e);
      }
    }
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
        role: user.role,
        profilePicture: user.profilePicture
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
        isOnline: user.isOnline,
        profilePicture: user.profilePicture
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

// Upload/Update profile picture
router.post('/profile-picture', authenticate, upload.single('profilePicture'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: { message: 'No file uploaded', code: 'NO_FILE' }
      });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      // Delete uploaded file if user not found
      fs.unlinkSync(req.file.path);
      return res.status(404).json({
        success: false,
        error: { message: 'User not found', code: 'USER_NOT_FOUND' }
      });
    }

    // Delete old profile picture if exists
    if (user.profilePicture) {
      const oldPath = path.join(__dirname, '..', user.profilePicture);
      try {
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      } catch (e) {
        console.error('Error deleting old profile picture:', e);
      }
    }

    // Update user with new profile picture
    const profilePicturePath = `/uploads/profiles/${req.file.filename}`;
    user.profilePicture = profilePicturePath;
    user.updatedAt = new Date();
    await user.save();

    res.json({
      success: true,
      profilePicture: profilePicturePath,
      message: 'Profile picture updated successfully'
    });
  } catch (error) {
    // Delete uploaded file on error
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (e) {
        console.error('Error deleting file:', e);
      }
    }
    console.error('Profile picture upload error:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Failed to update profile picture', code: 'SERVER_ERROR' }
    });
  }
});

// Delete profile picture
router.delete('/profile-picture', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: { message: 'User not found', code: 'USER_NOT_FOUND' }
      });
    }

    // Delete profile picture file if exists
    if (user.profilePicture) {
      const filePath = path.join(__dirname, '..', user.profilePicture);
      try {
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      } catch (e) {
        console.error('Error deleting profile picture file:', e);
      }

      user.profilePicture = null;
      user.updatedAt = new Date();
      await user.save();
    }

    res.json({
      success: true,
      message: 'Profile picture removed successfully'
    });
  } catch (error) {
    console.error('Profile picture delete error:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Failed to remove profile picture', code: 'SERVER_ERROR' }
    });
  }
});

module.exports = router;
