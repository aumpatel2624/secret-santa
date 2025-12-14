const express = require('express');
const { authenticate } = require('../middleware/auth');
const Event = require('../models/Event');
const User = require('../models/User');

const router = express.Router();

// Get current event
router.get('/current', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || !user.eventId) {
      return res.status(404).json({
        success: false,
        error: { message: 'Event not found', code: 'EVENT_NOT_FOUND' }
      });
    }

    const event = await Event.findById(user.eventId).populate('organizerId', 'username name').populate('participants', 'username name');
    res.json({ success: true, event });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

// Get event by ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizerId', 'username name').populate('participants', 'username name');
    if (!event) {
      return res.status(404).json({
        success: false,
        error: { message: 'Event not found', code: 'EVENT_NOT_FOUND' }
      });
    }
    res.json({ success: true, event });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

module.exports = router;
