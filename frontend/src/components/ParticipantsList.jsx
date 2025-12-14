import { motion } from 'framer-motion';
import AnimatedIcon from './AnimatedIcon';
import './ParticipantsList.css';

const skeletonVariants = {
  hidden: { opacity: 0.5 },
  visible: {
    opacity: 1,
    transition: {
      repeat: Infinity,
      duration: 1,
      ease: "easeInOut",
      repeatType: "reverse"
    }
  }
};

/**
 * Render a participants card that displays either a loading skeleton or a list of participants with online status.
 *
 * @param {{ _id: string, name: string, username: string, profilePicture?: string, isOnline?: boolean }[]|null|undefined} participants - Array of participant objects (may be null/undefined); each participant may include a profilePicture path and an isOnline flag.
 * @param {boolean} isLoading - When true, show a skeleton loading UI instead of the participant list.
 * @returns {JSX.Element} The participants card element: a skeleton placeholder when loading, otherwise a card showing total participants, online count, avatar (image or initial), username, and an online/offline indicator for each participant.
 */
function ParticipantsList({ participants, isLoading }) {
  const onlineCount = participants ? participants.filter(p => p.isOnline).length : 0;

  if (isLoading) {
    return (
      <div className="participants-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <AnimatedIcon src="https://cdn.lordicon.com/eszyyflr.json" trigger="hover" size={28} colors="primary:#43a047,secondary:#1a4d2e" />
          <h3 style={{ margin: 0 }}>Participants</h3>
        </div>
        <div className="stats">
          <span className="online-badge" style={{ width: '80px', height: '20px', background: 'rgba(255,255,255,0.1)', display: 'inline-block' }} />
        </div>
        <div className="participants-list">
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              className="participant-item skeleton"
              variants={skeletonVariants}
              initial="hidden"
              animate="visible"
            >
              <div className="participant-avatar skeleton-avatar" style={{ background: 'rgba(255,255,255,0.1)' }} />
              <div className="participant-info">
                <div className="skeleton-text" style={{ width: '100px', height: '14px', background: 'rgba(255,255,255,0.1)', marginBottom: '4px', borderRadius: '4px' }} />
                <div className="skeleton-text" style={{ width: '60px', height: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="participants-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <AnimatedIcon src="https://cdn.lordicon.com/eszyyflr.json" trigger="hover" size={28} colors="primary:#43a047,secondary:#1a4d2e" />
        <h3 style={{ margin: 0 }}>Participants ({participants.length})</h3>
      </div>
      <div className="stats">
        <span className="online-badge" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <AnimatedIcon src="https://cdn.lordicon.com/lomfljuq.json" trigger="loop" size={16} colors="primary:#43a047,secondary:#43a047" />
          <span>{onlineCount} Online</span>
        </span>
      </div>

      <div className="participants-list">
        {participants.length === 0 ? (
          <p className="no-participants">No participants yet</p>
        ) : (
          participants.map((participant) => (
            <div key={participant._id} className="participant-item">
              {participant.profilePicture ? (
                <img
                  src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${participant.profilePicture}`}
                  alt={participant.name}
                  className="participant-avatar-img"
                />
              ) : (
                <div className="participant-avatar">
                  {participant.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="participant-info">
                <p className="participant-name">{participant.name}</p>
                <p className="participant-username">@{participant.username}</p>
              </div>
              <div className={`status-indicator ${participant.isOnline ? 'online' : 'offline'}`}>
                {participant.isOnline ? (
                  <AnimatedIcon src="https://cdn.lordicon.com/lomfljuq.json" trigger="loop" size={16} colors="primary:#43a047,secondary:#43a047" delay={Math.random() * 2000} />
                ) : (
                  <AnimatedIcon src="https://cdn.lordicon.com/lomfljuq.json" trigger="none" size={16} colors="primary:#d3d3d3,secondary:#d3d3d3" />
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ParticipantsList;