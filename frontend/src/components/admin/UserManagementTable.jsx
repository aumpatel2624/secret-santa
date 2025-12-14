import { useState } from 'react';
import { motion } from 'framer-motion';
import RoleBadge from '../../components/RoleBadge';
import RoleChangeModal from './RoleChangeModal';
import './UserManagementTable.css';

// Variants for staggering
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 }
};

/**
 * Render a sortable, animated user management table with role-change controls.
 *
 * Displays users in an animated table, supports client-side sorting by role, name, or online status,
 * highlights the current user, and opens a confirmation modal to change another user's role.
 *
 * @param {Object[]} users - Array of user objects. Each object should include at least: `_id`, `name`, `username`, `email`, `role`, `isOnline`, and optionally `profilePicture`.
 * @param {Object} [stats] - Optional statistics to display in the header: `{ total, admin, participants, viewers }`.
 * @param {function(string, string): void} onRoleChange - Callback invoked when a role change is confirmed; called with `(userId, newRole)`.
 * @param {string} currentUserId - ID of the currently signed-in user; that user's row is highlighted and role actions are disabled.
 * @returns {JSX.Element} The rendered user management table element.
 */
function UserManagementTable({ users, stats, onRoleChange, currentUserId }) {
  // ... state ...
  const [sortBy, setSortBy] = useState('role');
  const [sortOrder, setSortOrder] = useState('asc');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // ... sorting logic ...
  const sortedUsers = [...users].sort((a, b) => {
    let compareValue = 0;
    if (sortBy === 'role') {
      const roleOrder = { admin: 0, participant: 1, viewer: 2 };
      compareValue = roleOrder[a.role] - roleOrder[b.role];
      if (compareValue === 0) compareValue = a.name.localeCompare(b.name);
    } else if (sortBy === 'name') {
      compareValue = a.name.localeCompare(b.name);
    } else if (sortBy === 'status') {
      compareValue = (b.isOnline ? 1 : 0) - (a.isOnline ? 1 : 0);
    }
    return sortOrder === 'asc' ? compareValue : -compareValue;
  });

  const handleRoleChangeClick = (user) => { setSelectedUser(user); setShowModal(true); };
  const handleConfirmRoleChange = (newRole) => { if (selectedUser) onRoleChange(selectedUser._id, newRole); setShowModal(false); setSelectedUser(null); };
  const handleSort = (column) => { if (sortBy === column) setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'); else { setSortBy(column); setSortOrder('asc'); } };

  return (
    <div className="user-management-table">
      {/* ... Header ... */}
      <div className="table-header">
        <div className="header-left">
          <h2>User Management</h2>
          <p className="header-subtitle">Manage roles and permissions</p>
        </div>
        {stats && (
          <div className="header-stats">
            <span className="stat-item">Total: <strong>{stats.total}</strong></span>
            <span className="stat-item">👑 Admin: <strong>{stats.admin}</strong></span>
            <span className="stat-item">🎁 Participants: <strong>{stats.participants}</strong></span>
            <span className="stat-item">👁️ Viewers: <strong>{stats.viewers}</strong></span>
          </div>
        )}
      </div>

      <div className="sort-controls">
        <button className={`sort-btn ${sortBy === 'role' ? 'active' : ''}`} onClick={() => handleSort('role')}>Sort by Role {sortBy === 'role' && (sortOrder === 'asc' ? '↑' : '↓')}</button>
        <button className={`sort-btn ${sortBy === 'name' ? 'active' : ''}`} onClick={() => handleSort('name')}>Sort by Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}</button>
        <button className={`sort-btn ${sortBy === 'status' ? 'active' : ''}`} onClick={() => handleSort('status')}>Sort by Status {sortBy === 'status' && (sortOrder === 'asc' ? '↑' : '↓')}</button>
      </div>

      <div className="table-wrapper">
        <table className="user-table">
          <thead>
            <tr>
              <th className="col-number">#</th>
              <th className="col-name">Name</th>
              <th className="col-username">Username</th>
              <th className="col-email">Email</th>
              <th className="col-role">Role</th>
              <th className="col-status">Status</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <motion.tbody
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {sortedUsers.map((user, index) => (
              <motion.tr
                key={user._id}
                className={user._id === currentUserId ? 'current-user' : ''}
                variants={itemVariants}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <td className="col-number">{index + 1}</td>
                <td className="col-name">
                  <div className="user-cell">
                    {user.profilePicture ? (
                      <img
                        src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${user.profilePicture}`}
                        alt={user.name}
                        className="avatar-img"
                      />
                    ) : (
                      <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
                    )}
                    <span>{user.name}</span>
                  </div>
                </td>
                <td className="col-username">@{user.username}</td>
                <td className="col-email">
                  <a href={`mailto:${user.email}`}>{user.email}</a>
                </td>
                <td className="col-role">
                  <RoleBadge role={user.role} />
                </td>
                <td className="col-status">
                  <span className={`status-indicator ${user.isOnline ? 'online' : 'offline'}`}>
                    {user.isOnline ? '🟢 Online' : '⚪ Offline'}
                  </span>
                </td>
                <td className="col-actions">
                  {user._id === currentUserId ? (
                    <span className="action-disabled">—</span>
                  ) : (
                    <button className="btn btn-action" onClick={() => handleRoleChangeClick(user)}>
                      Change Role
                    </button>
                  )}
                </td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>

      {showModal && selectedUser && (
        <RoleChangeModal
          user={selectedUser}
          onConfirm={handleConfirmRoleChange}
          onCancel={() => { setShowModal(false); setSelectedUser(null); }}
        />
      )}
    </div>
  );
}

export default UserManagementTable;