import { useState, useEffect } from 'react';
import './DrawSection.css';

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
      <div className="draw-section waiting">
        <h3>⏳ Waiting for Draw</h3>
        <p>The Secret Santa draw has not been triggered yet. Check back at the scheduled time!</p>
        <button className="btn btn-primary btn-small" onClick={handleDraw}>
          Trigger Draw (Admin)
        </button>
      </div>
    );
  }

  if (!assignment) {
    return (
      <div className="draw-section loading">
        <h3>🎲 Loading Assignment...</h3>
        <p>Your assignment is being prepared.</p>
      </div>
    );
  }

  if (revealed || assignment.isRevealed) {
    return (
      <div className="draw-section revealed">
        <h3>🎉 Your Assignment</h3>
        <div className="recipient-card">
          <p className="label">You need to give a gift to:</p>
          <p className="recipient-name">{assignment.receiverName}</p>
          <p className="revealed-time">
            Revealed: {new Date(assignment.revealedAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="draw-section ready">
      <h3>🎁 Ready to Reveal?</h3>
      <p>Click the button below to see who you're buying a gift for!</p>
      <button
        className="btn btn-primary btn-large"
        onClick={handleReveal}
        disabled={loading}
      >
        {loading ? 'Revealing...' : 'Reveal My Assignment'}
      </button>
    </div>
  );
}

export default DrawSection;
