const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const axios = require('axios');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/secret-santa', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  const User = require('./models/User');

  // Get admin user
  const user = await User.findOne({username: 'admin'});

  // Generate token
  const token = jwt.sign(
    { userId: user._id, username: user.username, role: user.role },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '24h' }
  );

  console.log('Testing /api/events/current endpoint\n');
  console.log('User ID:', user._id.toString());
  console.log('User eventId:', user.eventId ? user.eventId.toString() : 'MISSING');
  console.log('Token:', token);

  try {
    const response = await axios.get('http://localhost:5000/api/events/current', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    console.log('\nAPI Response:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.log('\nAPI Error:');
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Data:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.log(error.message);
    }
  }

  process.exit(0);
}).catch(err => {
  console.error('Connection error:', err.message);
  process.exit(1);
});
