import './RoleBadge.css';

function RoleBadge({ role, showLabel = true }) {
  const roleConfig = {
    admin: {
      icon: '👑',
      label: 'Admin',
      color: 'admin'
    },
    participant: {
      icon: '🎁',
      label: 'Participant',
      color: 'participant'
    },
    viewer: {
      icon: '👁️',
      label: 'Viewer',
      color: 'viewer'
    }
  };

  const config = roleConfig[role] || roleConfig.participant;

  return (
    <span className={`role-badge role-badge-${config.color}`} title={config.label}>
      <span className="role-badge-icon">{config.icon}</span>
      {showLabel && <span className="role-badge-label">{config.label}</span>}
    </span>
  );
}

export default RoleBadge;
