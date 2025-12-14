const express = require('express');
const { authenticate } = require('../middleware/auth');
const Assignment = require('../models/Assignment');
const Event = require('../models/Event');
const User = require('../models/User');

const router = express.Router();

// Get user's assignment
router.get('/my-assignment', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: { message: 'User not found', code: 'USER_NOT_FOUND' }
      });
    }

    const assignment = await Assignment.findOne({
      eventId: user.eventId,
      giverId: req.userId
    }).populate('receiverId', 'name username');

    if (!assignment) {
      return res.status(404).json({
        success: false,
        error: { message: 'No assignment yet', code: 'NO_ASSIGNMENT' }
      });
    }

    res.json({
      success: true,
      assignment: {
        receiverName: assignment.receiverId.name,
        isRevealed: assignment.isRevealed,
        revealedAt: assignment.revealedAt
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

// Reveal assignment
router.post('/reveal', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const assignment = await Assignment.findOne({
      eventId: user.eventId,
      giverId: req.userId
    });

    if (!assignment) {
      return res.status(404).json({
        success: false,
        error: { message: 'No assignment found', code: 'NO_ASSIGNMENT' }
      });
    }

    assignment.isRevealed = true;
    assignment.revealedAt = new Date();
    await assignment.save();

    res.json({ success: true, message: 'Assignment revealed' });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

module.exports = router;
