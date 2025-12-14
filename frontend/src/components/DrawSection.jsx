import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AnimatedIcon from './AnimatedIcon';
import './DrawSection.css';

/**
 * Render the DrawSection UI reflecting the current draw lifecycle, user role, and assignment data.
 *
 * Renders different visual states (waiting, post-draw viewer message, loading assignment, revealed assignment, ready-to-reveal)
 * and exposes actions for revealing an assignment or triggering the draw when permitted.
 *
 * @param {Object} props - Component props.
 * @param {{isRevealed?: boolean, receiverName?: string, revealedAt?: string|number|null}} props.assignment - Assignment details; may be null while being prepared.
 * @param {boolean} props.isDrawCompleted - Whether the overall draw process has finished.
 * @param {() => Promise<void>} props.onReveal - Async callback invoked to reveal the current user's assignment.
 * @param {() => void} props.onTriggerDraw - Callback invoked by admins to start/trigger the draw.
 * @param {{role?: string}} props.user - Current user object; role controls admin/viewer behavior (e.g., 'admin', 'viewer').
 * @returns {JSX.Element} The rendered draw section UI for the current state and user role.
 */
function DrawSection({ assignment, isDrawCompleted, onReveal, onTriggerDraw, user }) {
  const [revealed, setRevealed] = useState(false);
  const [loading, setLoading] = useState(false);
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (assignment?.isRevealed) {
      setRevealed(true);
    }
  }, [assignment]);

  const handleReveal = async () => {
    setLoading(true);
    try {
      await onReveal();
      setRevealed(true);
    } catch (err) {
      alert('Failed to reveal assignment');
    } finally {
      setLoading(false);
    }
  };

  const handleDraw = () => {
    if (window.confirm('Trigger the Secret Santa draw now?')) {
      onTriggerDraw();
    }
  };

  if (!isDrawCompleted) {
    return (
      <motion.div
        className="draw-section waiting"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
          <AnimatedIcon src="https://cdn.lordicon.com/kbtmbyzy.json" size={60} colors="primary:#0466c8,secondary:#979dac" trigger="loop" />
        </div>
        <h3>Waiting for the smoke signal</h3>
        <p>The draw hasn't started yet. Keep your lighter ready!</p>

        {isAdmin && (
          <button className="btn btn-primary btn-small" onClick={handleDraw}>
            Light the fuse (Admin)
          </button>
        )}
      </motion.div>
    );
  }

  // Viewers and Admins (Post-Draw)
  if (user?.role === 'viewer' || (isAdmin && isDrawCompleted)) {
    return (
      <motion.div
        className="draw-section viewer-message"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
          <AnimatedIcon src="https://cdn.lordicon.com/vfczflna.json" size={60} colors="primary:#0353a4,secondary:#979dac" trigger="morph" />
        </div>
        <h3>{isAdmin ? 'The smoke has cleared' : 'Just Watching?'}</h3>
        <p>
          {isAdmin
            ? 'The draw is complete. Check the dashboard for stats.'
            : 'You are observing the chaos from a safe distance.'}
        </p>
      </motion.div>
    );
  }

  if (!assignment) {
    return (
      <motion.div
        className="draw-section loading"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
          <AnimatedIcon src="https://cdn.lordicon.com/jsoeastu.json" size={60} colors="primary:#0466c8,secondary:#979dac" trigger="loop" />
        </div>
        <h3>Rolling the papers...</h3>
        <p>Your assignment is being prepared.</p>
      </motion.div>
    );
  }

  if (revealed || assignment.isRevealed) {
    return (
      <motion.div
        className="draw-section revealed"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
          <AnimatedIcon src="https://cdn.lordicon.com/tqywkdcz.json" size={80} colors="primary:#0466c8,secondary:#979dac" trigger="loop" />
        </div>
        <h3>Target Acquired</h3>
        <div className="recipient-card">
          <p className="label">You need to gift:</p>
          <p className="recipient-name">{assignment.receiverName}</p>
          <p className="revealed-time">
            Revealed: {new Date(assignment.revealedAt).toLocaleDateString()}
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="draw-section ready"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
        <AnimatedIcon src="https://cdn.lordicon.com/lupuorrc.json" size={80} colors="primary:#0466c8,secondary:#979dac" trigger="hover" />
      </div>
      <h3>Ready to Spark?</h3>
      <p>Click below to see who you got!</p>
      <button
        className="btn btn-primary btn-large"
        onClick={handleReveal}
        disabled={loading}
      >
        {loading ? 'Lighting up...' : 'Reveal Assignment'}
      </button>
    </motion.div>
  );
}

export default DrawSection;