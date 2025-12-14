const mongoose = require('mongoose');
const io = require('socket.io-client');
const jwt = require('jsonwebtoken');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/secret-santa', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  const User = require('./models/User');
  const Event = require('./models/Event');

  console.log('Testing trigger_draw...\n');

  // Get event
  const event = await Event.findOne();

  if (!event) {
    console.log('❌ No event found! Run seed script first.');
    process.exit(1);
  }

  console.log('Event found:', event.title);
  console.log('Draw completed:', event.isDrawCompleted);
  console.log('Participants:', event.participants.length);

  // Check participants are eligible
  const populated = await event.populate('participants', '_id role');
  const eligibleCount = populated.participants.filter(p => p.role === 'admin' || p.role === 'participant').length;
  console.log('Eligible participants (admin + participant):', eligibleCount);

  if (eligibleCount < 3) {
    console.log('❌ Need at least 3 eligible participants!');
    process.exit(1);
  }

  // Get admin user token
  const admin = await User.findOne({role: 'admin'});
  const token = jwt.sign(
    { userId: admin._id, username: admin.username, role: 'admin' },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '24h' }
  );

  console.log('\nConnecting to WebSocket...');

  const socket = io('http://localhost:5000', {
    auth: { token }
  });

  socket.on('connect', () => {
    console.log('✅ Connected to WebSocket\n');

    console.log('Triggering draw...');
    socket.emit('trigger_draw', {
      eventId: event._id.toString()
    });
  });

  socket.on('draw_complete', (data) => {
    console.log('✅ Draw completed!');
    console.log('Message:', data.message);

    // Check if event was updated
    setTimeout(async () => {
      const updatedEvent = await Event.findById(event._id);
      console.log('\nEvent after draw:');
      console.log('  isDrawCompleted:', updatedEvent.isDrawCompleted);

      socket.disconnect();
      process.exit(0);
    }, 500);
  });

  socket.on('draw_error', (data) => {
    console.log('❌ Draw error:', data.message);
    socket.disconnect();
    process.exit(1);
  });

  socket.on('error', (err) => {
    console.log('❌ Socket error:', err);
    process.exit(1);
  });

  // Timeout
  setTimeout(() => {
    console.log('❌ Timeout waiting for response');
    process.exit(1);
  }, 5000);

}).catch(err => {
  console.error('Connection error:', err.message);
  process.exit(1);
});
