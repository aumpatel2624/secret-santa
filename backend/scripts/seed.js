/**
 * Seed Script for Secret Santa v2.0
 *
 * This script:
 * 1. Clears all existing users, events, messages, and assignments
 * 2. Creates a default event
 * 3. Seeds 12 test users with different roles:
 *    - 1 Admin
 *    - 8 Participants
 *    - 3 Viewers
 *
 * Usage: node scripts/seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

const User = require('../models/User');
const Event = require('../models/Event');
const Message = require('../models/Message');
const Assignment = require('../models/Assignment');
const RoleChangeLog = require('../models/RoleChangeLog');

// Test users to seed
const testUsers = [
  {
    name: 'Admin User',
    username: 'admin',
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin'
  },
  {
    name: 'Alice Johnson',
    username: 'alice_j',
    email: 'alice@example.com',
    password: 'password123',
    role: 'participant'
  },
  {
    name: 'Bob Smith',
    username: 'bob_smith',
    email: 'bob@example.com',
    password: 'password123',
    role: 'participant'
  },
  {
    name: 'Carol Davis',
    username: 'carol_d',
    email: 'carol@example.com',
    password: 'password123',
    role: 'participant'
  },
  {
    name: 'David Wilson',
    username: 'david_w',
    email: 'david@example.com',
    password: 'password123',
    role: 'participant'
  },
  {
    name: 'Eve Martinez',
    username: 'eve_m',
    email: 'eve@example.com',
    password: 'password123',
    role: 'participant'
  },
  {
    name: 'Frank Garcia',
    username: 'frank_g',
    email: 'frank@example.com',
    password: 'password123',
    role: 'participant'
  },
  {
    name: 'Grace Lee',
    username: 'grace_l',
    email: 'grace@example.com',
    password: 'password123',
    role: 'participant'
  },
  {
    name: 'Henry Brown',
    username: 'henry_b',
    email: 'henry@example.com',
    password: 'password123',
    role: 'participant'
  },
  {
    name: 'Iris Chen',
    username: 'iris_c',
    email: 'iris@example.com',
    password: 'password123',
    role: 'viewer'
  },
  {
    name: 'Jack Moore',
    username: 'jack_m',
    email: 'jack@example.com',
    password: 'password123',
    role: 'viewer'
  },
  {
    name: 'Kate Taylor',
    username: 'kate_t',
    email: 'kate@example.com',
    password: 'password123',
    role: 'viewer'
  }
];

async function hashPassword(password) {
  const salt = await bcryptjs.genSalt(10);
  return bcryptjs.hash(password, salt);
}

async function seed() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/secret-santa', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    console.log('\n🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Event.deleteMany({});
    await Message.deleteMany({});
    await Assignment.deleteMany({});
    await RoleChangeLog.deleteMany({});
    console.log('✓ Cleared all collections');

    // Hash passwords and create users
    console.log('\n👥 Creating test users...');
    const hashedUsers = await Promise.all(
      testUsers.map(async (user) => ({
        ...user,
        password: await hashPassword(user.password),
        isOnline: false,
        lastSeen: new Date()
      }))
    );

    const createdUsers = await User.insertMany(hashedUsers);
    console.log(`✓ Created ${createdUsers.length} users`);

    // Create event with first user as organizer
    console.log('\n🎁 Creating event...');
    const drawDateTime = new Date();
    drawDateTime.setDate(drawDateTime.getDate() + 7); // 7 days from now

    const event = await Event.create({
      title: 'Holiday Secret Santa 2024',
      organizerId: createdUsers[0]._id, // Admin user
      drawDateTime: drawDateTime,
      isDrawCompleted: false,
      maxParticipants: 20,
      participants: createdUsers.map(u => u._id) // Add all users as participants
    });
    console.log('✓ Created event:', event.title);

    // Update all users with eventId
    console.log('\n🔗 Associating users with event...');
    await User.updateMany(
      {},
      { eventId: event._id }
    );
    console.log('✓ Associated all users with event');

    // Display seeded data summary
    console.log('\n' + '='.repeat(60));
    console.log('✅ SEED SCRIPT COMPLETED SUCCESSFULLY');
    console.log('='.repeat(60));
    console.log('\n📊 SEEDED DATA SUMMARY:');
    console.log('─'.repeat(60));

    console.log('\n📋 Event Details:');
    console.log(`  Title: ${event.title}`);
    console.log(`  Draw Date: ${drawDateTime.toLocaleString()}`);
    console.log(`  Total Participants: ${event.participants.length}`);

    console.log('\n👥 Users by Role:');
    const roleStats = {
      admin: createdUsers.filter(u => u.role === 'admin').length,
      participant: createdUsers.filter(u => u.role === 'participant').length,
      viewer: createdUsers.filter(u => u.role === 'viewer').length
    };

    console.log(`  👑 Admin: ${roleStats.admin}`);
    console.log(`  🎁 Participant: ${roleStats.participant}`);
    console.log(`  👁️  Viewer: ${roleStats.viewer}`);

    console.log('\n🔐 Test Credentials:');
    console.log('─'.repeat(60));
    createdUsers.forEach((user, index) => {
      const roleIcon = user.role === 'admin' ? '👑' : user.role === 'participant' ? '🎁' : '👁️ ';
      console.log(`${index + 1}. ${roleIcon} ${user.name}`);
      console.log(`   Username: ${user.username}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Password: password123`);
      console.log(`   Role: ${user.role}`);
      console.log();
    });

    console.log('='.repeat(60));
    console.log('🚀 Ready for testing!');
    console.log('='.repeat(60));

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during seeding:', error.message);
    console.error(error);
    await mongoose.connection.close();
    process.exit(1);
  }
}

seed();
