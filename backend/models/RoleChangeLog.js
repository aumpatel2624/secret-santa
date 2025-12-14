const mongoose = require('mongoose');

const roleChangeLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  changedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  oldRole: {
    type: String,
    enum: ['admin', 'participant', 'viewer'],
    required: true
  },
  newRole: {
    type: String,
    enum: ['admin', 'participant', 'viewer'],
    required: true
  },
  reason: String,
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('RoleChangeLog', roleChangeLogSchema);
