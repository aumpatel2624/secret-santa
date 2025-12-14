const express = require('express');
const { body, validationResult } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const Message = require('../models/Message');
const User = require('../models/User');

const router = express.Router();

// Get message history
router.get('/', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const messages = await Message.find({ eventId: user.eventId })
      .sort({ createdAt: -1 })
      .limit(50)
      .select('senderId senderName content timestamp');

    res.json({ success: true, messages: messages.reverse() });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

// Send message (via REST for initial load, WebSocket for real-time)
router.post('/', [
  authenticate,
  body('content').trim().notEmpty().withMessage('Message cannot be empty').isLength({ max: 500 }).withMessage('Message too long')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { content } = req.body;
    const user = await User.findById(req.userId);

    const message = new Message({
      eventId: user.eventId,
      senderId: req.userId,
      senderName: user.name,
      content
    });

    await message.save();

    res.status(201).json({
      success: true,
      message: {
        senderId: message.senderId,
        senderName: message.senderName,
        content: message.content,
        timestamp: message.timestamp
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

module.exports = router;
