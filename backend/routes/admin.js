const express = require('express');
const User = require('../models/User');
const Event = require('../models/Event');
const Assignment = require('../models/Assignment');
const RoleChangeLog = require('../models/RoleChangeLog');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Store io instance (will be set by main server)
let io = null;
router.setIO = (ioInstance) => {
  io = ioInstance;
};

// GET /api/admin/users - Get all users with stats
router.get('/users', authenticate, requireAdmin, async (req, res) => {
  try {
    const users = await User.find({}).select('-password');

    // Calculate stats
    const stats = {
      total: users.length,
      admin: users.filter(u => u.role === 'admin').length,
      participants: users.filter(u => u.role === 'participant').length,
      viewers: users.filter(u => u.role === 'viewer').length
    };

    // Get current event
    const event = await Event.findOne().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        users,
        stats,
        event // Include event data
      }
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

// PUT /api/admin/users/:userId/role - Change user role
router.put('/users/:userId/role', authenticate, requireAdmin, async (req, res) => {
  try {
    const { userId } = req.params;
    const { newRole } = req.body;

    // Validate new role
    if (!['participant', 'viewer'].includes(newRole)) {
      return res.status(400).json({
        success: false,
        error: {
          message: "Invalid role. Must be 'participant' or 'viewer'",
          code: 'INVALID_ROLE'
        }
      });
    }

    // Prevent admin from changing their own role
    if (req.userId.toString() === userId) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'You cannot change your own role',
          code: 'SELF_ROLE_CHANGE'
        }
      });
    }

    // Find target user
    const targetUser = await User.findById(userId);
    if (!targetUser) {
      return res.status(404).json({
        success: false,
        error: { message: 'User not found', code: 'NOT_FOUND' }
      });
    }

    const oldRole = targetUser.role;

    // Check minimum participants constraint
    if (newRole === 'viewer') {
      const participants = await User.countDocuments({
        role: { $in: ['admin', 'participant'] }
      });

      if (participants <= 3) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Cannot change role. Minimum 3 participants required.',
            code: 'MIN_PARTICIPANTS_REQUIRED'
          }
        });
      }
    }

    // Update user role
    targetUser.role = newRole;
    targetUser.updatedAt = new Date();
    await targetUser.save();

    // Create audit log
    const log = new RoleChangeLog({
      userId: targetUser._id,
      changedBy: req.userId,
      oldRole,
      newRole,
      timestamp: new Date()
    });
    await log.save();

    // Emit WebSocket event if io is available
    if (io) {
      const event = await Event.findOne().sort({ createdAt: -1 });
      if (event) {
        io.to(`event_${event._id}`).emit('user_role_updated', {
          userId: targetUser._id,
          newRole,
          oldRole,
          timestamp: new Date()
        });

        // Send personal notification to affected user
        const userSockets = new Map();
        // Note: In a real app, you'd get this from a global state
        // For now, the event broadcast will notify them
      }
    }

    res.json({
      success: true,
      message: 'User role updated successfully',
      data: {
        userId: targetUser._id,
        oldRole,
        newRole,
        updatedAt: targetUser.updatedAt
      }
    });
  } catch (error) {
    console.error('Error changing role:', error);
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

// PUT /api/admin/event/settings - Update event settings (e.g. draw time)
router.put('/event/settings', authenticate, requireAdmin, async (req, res) => {
  try {
    const { title, drawDateTime } = req.body;

    const event = await Event.findOne().sort({ createdAt: -1 });
    if (!event) {
      return res.status(404).json({ success: false, error: { message: 'Event not found' } });
    }

    if (title) event.title = title;
    if (drawDateTime) {
      const date = new Date(drawDateTime);
      if (isNaN(date.getTime())) {
        return res.status(400).json({ success: false, error: { message: 'Invalid date format' } });
      }
      // Check if date is in the future (optional, but good practice)
      // if (date <= new Date()) return res.status(400) ... 

      event.drawDateTime = date;
      event.drawDateTime = date;

      // Reset for new draw: Clear assignments and set incomplete
      if (date > new Date()) {
        event.isDrawCompleted = false;
        await Assignment.deleteMany({ eventId: event._id });
        console.log(`Assignments cleared for event ${event._id} due to new schedule.`);
      } else {
        // If setting to past/now (forcing immediate?), we might still want reset, 
        // but 'start_countdown' logic handles immediate execution. 
        // Let's assume any settings update implies a reset is desired.
        event.isDrawCompleted = false;
        await Assignment.deleteMany({ eventId: event._id });
      }
    }

    event.updatedAt = new Date();
    await event.save();

    // Broadcast update
    if (io) {
      io.emit('event_settings_updated', {
        title: event.title,
        drawDateTime: event.drawDateTime,
        timestamp: new Date()
      });
    }

    res.json({
      success: true,
      message: 'Event settings updated',
      data: {
        _id: event._id,
        title: event.title,
        drawDateTime: event.drawDateTime
      }
    });
  } catch (error) {
    console.error('Error updating settings:', error);
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

// GET /api/admin/dashboard-stats - Get dashboard statistics
router.get('/dashboard-stats', authenticate, requireAdmin, async (req, res) => {
  try {
    const event = await Event.findOne().sort({ createdAt: -1 });
    const users = await User.find({});

    const onlineCount = users.filter(u => u.isOnline).length;
    const assignments = event ? (event.isDrawCompleted ? users.filter(u => u.role !== 'viewer').length : 0) : 0;

    res.json({
      success: true,
      data: {
        event: {
          title: event?.title || 'Secret Santa',
          drawDateTime: event?.drawDateTime,
          isDrawCompleted: event?.isDrawCompleted || false,
          timeUntilDraw: event?.drawDateTime
            ? Math.max(0, event.drawDateTime.getTime() - Date.now())
            : null
        },
        users: {
          total: users.length,
          admin: users.filter(u => u.role === 'admin').length,
          participants: users.filter(u => u.role === 'participant').length,
          viewers: users.filter(u => u.role === 'viewer').length,
          online: onlineCount,
          offline: users.length - onlineCount
        },
        assignments: {
          total: assignments,
          revealed: 0 // TODO: implement revealed count from Assignment collection
        }
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ success: false, error: { message: 'Server error', code: 'SERVER_ERROR' } });
  }
});

module.exports = router;
