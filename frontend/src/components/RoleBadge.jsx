import AnimatedIcon from './AnimatedIcon';
import './RoleBadge.css';

/**
 * Render a compact role badge showing an animated icon and optional label for a given role.
 *
 * @param {Object} props
 * @param {string} props.role - Role key determining the badge (supported: "admin", "participant", "viewer"); unknown values default to "participant".
 * @param {boolean} [props.showLabel=true] - Whether to render the textual label next to the icon.
 * @returns {JSX.Element} A span element containing the role icon and, optionally, the role label.
 */
function RoleBadge({ role, showLabel = true }) {
  const roleConfig = {
    admin: {
      iconUrl: 'https://cdn.lordicon.com/qhgmphtg.json', // Crown/medal
      label: 'Admin',
      color: 'admin',
      iconColor: 'primary:#979dac,secondary:#0466c8'
    },
    participant: {
      iconUrl: 'https://cdn.lordicon.com/lupuorrc.json', // Gift
      label: 'Participant',
      color: 'participant',
      iconColor: 'primary:#0466c8,secondary:#979dac'
    },
    viewer: {
      iconUrl: 'https://cdn.lordicon.com/vfczflna.json', // Eye/Looking
      label: 'Viewer',
      color: 'viewer',
      iconColor: 'primary:#0353a4,secondary:#5c677d'
    }
  };

  const config = roleConfig[role] || roleConfig.participant;

  return (
    <span className={`role-badge role-badge-${config.color}`} title={config.label}>
      <span className="role-badge-icon" style={{ display: 'flex', alignItems: 'center' }}>
        <AnimatedIcon
          src={config.iconUrl}
          trigger="hover"
          size={20}
          colors={config.iconColor}
        />
      </span>
      {showLabel && <span className="role-badge-label">{config.label}</span>}
    </span>
  );
}

export default RoleBadge;