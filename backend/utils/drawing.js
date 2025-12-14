const Assignment = require('../models/Assignment');
const User = require('../models/User');

// Fisher-Yates shuffle algorithm
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Perform Secret Santa drawing
// Note: Viewers are automatically excluded before calling this function
async function performDraw(eventId, participants) {
  // Filter to only include admin and participant roles
  // (viewers should already be filtered out by caller, but we ensure it here)
  const fullParticipants = await User.find({
    _id: { $in: participants }
  }).select('_id role');

  const eligibleParticipants = fullParticipants
    .filter(user => user.role === 'participant')
    .map(user => user._id);

  if (eligibleParticipants.length < 3) {
    throw new Error('Minimum 3 active participants (excluding admins/viewers) required for drawing');
  }

  // Clear existing assignments for this event (prevent duplicate conflicts)
  await Assignment.deleteMany({ eventId });

  // Shuffle participants
  const shuffled = shuffle(eligibleParticipants);

  // Create assignments in a circle (A→B→C→A pattern)
  const assignments = [];
  for (let i = 0; i < shuffled.length; i++) {
    const giver = shuffled[i];
    const receiver = shuffled[(i + 1) % shuffled.length];

    // Ensure no self-assignment
    if (giver === receiver) {
      throw new Error('Drawing failed: Self-assignment detected. Please try again.');
    }

    const assignment = new Assignment({
      eventId,
      giverId: giver,
      receiverId: receiver,
      isRevealed: false
    });

    assignments.push(assignment);
  }

  // Save all assignments
  await Assignment.insertMany(assignments);

  return assignments;
}

module.exports = { performDraw, shuffle };
