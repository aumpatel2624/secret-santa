import { useState } from 'react';
import RoleBadge from '../RoleBadge';
import './RoleChangeModal.css';

function RoleChangeModal({ user, onConfirm, onCancel }) {
  const [selectedRole, setSelectedRole] = useState('');
  const [isDrawCompleted] = useState(false); // This would come from parent in real app

  const handleConfirm = () => {
    if (selectedRole && selectedRole !== user.role) {
      onConfirm(selectedRole);
    }
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Change User Role</h3>
          <button className="modal-close" onClick={onCancel}>✕</button>
        </div>

        <div className="modal-body">
          <div className="user-info">
            <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
            <div className="user-details">
              <p className="user-name">{user.name}</p>
              <p className="user-username">@{user.username}</p>
              <p className="user-email">{user.email}</p>
            </div>
          </div>

          <div className="role-change-section">
            <p className="section-label">Current Role:</p>
            <div className="current-role">
              <RoleBadge role={user.role} />
            </div>

            <p className="section-label">Change to:</p>
            <div className="role-options">
              {['participant', 'viewer'].map((role) => (
                <label key={role} className="role-option">
                  <input
                    type="radio"
                    name="newRole"
                    value={role}
                    checked={selectedRole === role}
                    onChange={(e) => setSelectedRole(e.target.value)}
                  />
                  <span className="option-content">
                    <RoleBadge role={role} />
                    <span className="option-description">
                      {role === 'participant'
                        ? 'Will receive an assignment in the draw'
                        : 'Will not participate in the gift exchange'}
                    </span>
                  </span>
                </label>
              ))}
            </div>

            {isDrawCompleted && user.role === 'participant' && selectedRole === 'viewer' && (
              <div className="warning-box">
                <p className="warning-title">⚠️ Draw Already Completed</p>
                <p className="warning-text">
                  Changing to Viewer will remove their assignment and reassign their giver to someone else. This action cannot be undone.
                </p>
              </div>
            )}

            {isDrawCompleted && user.role === 'viewer' && selectedRole === 'participant' && (
              <div className="info-box">
                <p className="info-title">ℹ️ Note: Draw Already Completed</p>
                <p className="info-text">
                  This user won't receive an assignment since the draw has already been completed.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button
            className="btn btn-primary"
            onClick={handleConfirm}
            disabled={!selectedRole || selectedRole === user.role}
          >
            Confirm Change
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoleChangeModal;
