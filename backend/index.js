require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server: SocketIOServer } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/events');
const assignmentRoutes = require('./routes/assignments');
const userRoutes = require('./routes/users');
const messageRoutes = require('./routes/messages');
const adminRoutes = require('./routes/admin');

const User = require('./models/User');
const Event = require('./models/Event');
const Message = require('./models/Message');
const { performDraw } = require('./utils/drawing');

const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/secret-santa', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB connected');
}).catch(err => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/admin', adminRoutes);

// WebSocket handling
const userSockets = new Map(); // Map of userId -> socketId
const drawTimers = new Map(); // Map of eventId -> timer

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // User joins
  socket.on('user_join', async (data) => {
    try {
      const { userId, eventId } = data;
      socket.join(`event_${eventId}`);
      userSockets.set(userId, socket.id);

      // Update user online status
      await User.findByIdAndUpdate(userId, {
        isOnline: true,
        socketId: socket.id,
        lastSeen: new Date()
      });

      // Broadcast user status
      io.to(`event_${eventId}`).emit('status_update', {
        userId,
        isOnline: true,
        timestamp: new Date()
      });

      console.log(`User ${userId} joined event ${eventId}`);
    } catch (error) {
      console.error('Error in user_join:', error);
    }
  });

  // Send message
  socket.on('send_message', async (data) => {
    try {
      const { userId, eventId, content, senderName } = data;

      // Validate message
      if (!content || content.trim().length === 0 || content.length > 500) {
        socket.emit('message_error', { message: 'Invalid message' });
        return;
      }

      // Save message
      const message = new Message({
        eventId,
        senderId: userId,
        senderName,
        content
      });
      await message.save();

      // Broadcast message
      io.to(`event_${eventId}`).emit('new_message', {
        senderId: message.senderId,
        senderName: message.senderName,
        content: message.content,
        timestamp: message.timestamp
      });
    } catch (error) {
      console.error('Error in send_message:', error);
      socket.emit('message_error', { message: 'Failed to send message' });
    }
  });

  // Trigger draw (admin only - simplified for V1)
  socket.on('trigger_draw', async (data) => {
    try {
      const { eventId } = data;
      const event = await Event.findById(eventId).populate('participants', '_id role');

      if (event.isDrawCompleted) {
        socket.emit('draw_error', { message: 'Draw already completed' });
        return;
      }

      // Filter to only include admin and participant roles (exclude viewers)
      const eligibleParticipants = event.participants
        .filter(p => p.role === 'admin' || p.role === 'participant')
        .map(p => p._id);

      // Check minimum participants
      if (eligibleParticipants.length < 3) {
        socket.emit('draw_error', { message: 'Minimum 3 active participants required (viewers excluded)' });
        return;
      }

      await performDraw(eventId, eligibleParticipants);

      // Mark event as draw completed
      event.isDrawCompleted = true;
      event.updatedAt = new Date();
      await event.save();

      // Send role-based messages
      // Participants and admins get assignment reveal message
      event.participants.forEach(participant => {
        if (participant.role === 'admin' || participant.role === 'participant') {
          io.to(userSockets.get(participant._id.toString())).emit('draw_complete', {
            message: 'Secret Santa draw complete! Click "Reveal My Assignment" to see who you got.',
            timestamp: new Date()
          });
        }
      });

      // Viewers get a different message
      event.participants.forEach(participant => {
        if (participant.role === 'viewer') {
          io.to(userSockets.get(participant._id.toString())).emit('draw_complete', {
            message: 'Secret Santa draw completed! Participants have received their assignments.',
            timestamp: new Date()
          });
        }
      });

      console.log(`Draw completed for event ${eventId}`);
    } catch (error) {
      console.error('Error in trigger_draw:', error);
      socket.emit('draw_error', { message: error.message || 'Drawing failed' });
    }
  });

  // Timer update
  socket.on('start_countdown', async (data) => {
    try {
      const { eventId, drawDateTime } = data;

      // Clear existing timer if any
      if (drawTimers.has(eventId)) {
        clearInterval(drawTimers.get(eventId));
      }

      // Send initial countdown
      const updateCountdown = () => {
        const now = new Date();
        const diff = new Date(drawDateTime) - now;

        if (diff <= 0) {
          // Draw time reached
          clearInterval(timer);
          drawTimers.delete(eventId);
          io.to(`event_${eventId}`).emit('timer_reached', { message: 'Draw time! Initiating automatic draw...' });

          // Auto-trigger draw
          socket.emit('trigger_draw', { eventId });
        } else {
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);

          io.to(`event_${eventId}`).emit('timer_update', {
            days,
            hours,
            minutes,
            seconds
          });
        }
      };

      // Update every second
      const timer = setInterval(updateCountdown, 1000);
      drawTimers.set(eventId, timer);

      // Send immediate update
      updateCountdown();
    } catch (error) {
      console.error('Error in start_countdown:', error);
    }
  });

  // Role changed - broadcast to all users in event
  socket.on('role_changed', async (data) => {
    try {
      const { userId, eventId, newRole, changedBy, oldRole } = data;

      // Notify all users in event that someone's role changed
      io.to(`event_${eventId}`).emit('user_role_updated', {
        userId,
        newRole,
        oldRole,
        changedBy,
        timestamp: new Date()
      });

      // Send personal notification to affected user if online
      const userSocket = userSockets.get(userId.toString());
      if (userSocket) {
        io.to(userSocket).emit('your_role_changed', {
          oldRole,
          newRole,
          message: `Your role has been changed from ${oldRole} to ${newRole}`,
          timestamp: new Date()
        });
      }

      console.log(`User ${userId} role changed from ${oldRole} to ${newRole}`);
    } catch (error) {
      console.error('Error in role_changed:', error);
    }
  });

  // User disconnect
  socket.on('disconnect', async () => {
    try {
      console.log('User disconnected:', socket.id);

      // Find and update user
      const user = await User.findOne({ socketId: socket.id });
      if (user) {
        await User.findByIdAndUpdate(user._id, {
          isOnline: false,
          lastSeen: new Date()
        });

        // Broadcast offline status
        if (user.eventId) {
          io.to(`event_${user.eventId}`).emit('status_update', {
            userId: user._id,
            isOnline: false,
            timestamp: new Date()
          });
        }

        userSockets.delete(user._id);
      }
    } catch (error) {
      console.error('Error in disconnect:', error);
    }
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Secret Santa server running on port ${PORT}`);
});
