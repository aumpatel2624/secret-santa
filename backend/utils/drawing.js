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
/**
 * Perform a Secret Santa draw for an event by assigning each eligible participant a recipient in a circular pattern.
 *
 * Retrieves users for the given participant IDs, filters to eligible participants (role "participant"), ensures at least three eligible participants,
 * clears existing assignments for the event, creates a circular assignment (each giver -> next receiver), persists the assignments, and returns them.
 *
 * @param {import('mongoose').Types.ObjectId|string} eventId - The event identifier for which assignments are created.
 * @param {Array<import('mongoose').Types.ObjectId|string>} participants - Array of user IDs to consider for the draw (callers should have excluded viewers).
 * @returns {Array<Assignment>} The created Assignment documents.
 * @throws {Error} If fewer than three eligible participants remain ("Minimum 3 active participants (excluding admins/viewers) required for drawing").
 * @throws {Error} If a self-assignment is detected during construction ("Drawing failed: Self-assignment detected. Please try again.").
 */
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