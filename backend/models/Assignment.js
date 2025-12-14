const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  giverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  receiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isRevealed: {
    type: Boolean,
    default: false
  },
  revealedAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Ensure unique assignment per event and giver
assignmentSchema.index({ eventId: 1, giverId: 1 }, { unique: true });

module.exports = mongoose.model('Assignment', assignmentSchema);
