import './ParticipantsList.css';

function ParticipantsList({ participants }) {
  const onlineCount = participants.filter(p => p.isOnline).length;

  return (
    <div className="participants-card">
      <h3>👥 Participants ({participants.length})</h3>
      <div className="stats">
        <span className="online-badge">
          🟢 {onlineCount} Online
        </span>
      </div>

      <div className="participants-list">
        {participants.length === 0 ? (
          <p className="no-participants">No participants yet</p>
        ) : (
          participants.map((participant) => (
            <div key={participant._id} className="participant-item">
              <div className="participant-avatar">
                {participant.name.charAt(0).toUpperCase()}
              </div>
              <div className="participant-info">
                <p className="participant-name">{participant.name}</p>
                <p className="participant-username">@{participant.username}</p>
              </div>
              <div className={`status-indicator ${participant.isOnline ? 'online' : 'offline'}`}>
                {participant.isOnline ? '🟢' : '⚫'}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ParticipantsList;
