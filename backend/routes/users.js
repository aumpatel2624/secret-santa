const express = require('express');
const { authenticate } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

// Get all participants
router.get('/', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const participants = await User.find({ eventId: user.eventId }).select('name username isOnline profilePicture');

    const sorted = participants.sort((a, b) => {
      if (a.isOnline !== b.isOnline) {
        return b.isOnline - a.isOnline;
      }
      return a.name.localeCompare(b.name);
    });

    const onlineCount = sorted.filter(p => p.isOnline).length;

    res.json({
      success: true,
      users: sorted,
      stats: {
        online: onlineCount,
        total: sorted.length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

// Update user online status
router.put('/status', authenticate, async (req, res) => {
  try {
    const { isOnline } = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { isOnline, lastSeen: new Date() },
      { new: true }
    );

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

module.exports = router;
