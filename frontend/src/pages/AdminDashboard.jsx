import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';
import { motion } from 'framer-motion';
import RoleBadge from '../components/RoleBadge';
import AnimatedIcon from '../components/AnimatedIcon';
import UserManagementTable from '../components/admin/UserManagementTable';
import './AdminDashboard.css';

/**
 * Render the admin dashboard for managing users, monitoring real-time status, and configuring event settings.
 *
 * Establishes a WebSocket connection for real-time user role and online-status updates and fetches admin data (users, stats, and event) on mount.
 *
 * @param {Object} props.user - The currently authenticated admin user; used for access control and attribution of actions.
 * @param {Object} props.event - Fallback event data used when server-provided event settings are not yet loaded.
 * @param {Function} props.onLogout - Callback invoked when the admin chooses to log out.
 * @returns {JSX.Element} The admin dashboard UI including user management and event overview tabs.
 */
function AdminDashboard({ user, event, onLogout }) {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [currentEvent, setCurrentEvent] = useState(null); // Local event state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('users');
  const [socket, setSocket] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    // Connect to WebSocket
    const newSocket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000', {
      auth: { token }
    });

    setSocket(newSocket);

    // Listen for real-time updates
    newSocket.on('user_role_updated', (data) => {
      setUsers(prev =>
        prev.map(u =>
          u._id === data.userId
            ? { ...u, role: data.newRole }
            : u
        )
      );
    });

    newSocket.on('status_update', (data) => {
      setUsers(prev =>
        prev.map(u =>
          u._id === data.userId
            ? { ...u, isOnline: data.isOnline }
            : u
        )
      );
    });

    return () => {
      newSocket.disconnect();
    };
  }, [user, token, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const headers = { Authorization: `Bearer ${token}` };

        // Fetch all users
        const usersRes = await axios.get('/api/admin/users', { headers });
        setUsers(usersRes.data.data.users);
        setStats(usersRes.data.data.stats);
        if (usersRes.data.data.event) {
          setCurrentEvent(usersRes.data.data.event);
        }
      } catch (err) {
        const errorMsg = err.response?.data?.error?.message || 'Failed to load admin data';
        setError(errorMsg);
        console.error('Error loading admin data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const response = await axios.put(`/api/admin/users/${userId}/role`, { newRole }, { headers });

      if (response.data.success) {
        // Update local state
        setUsers(prev =>
          prev.map(u =>
            u._id === userId
              ? { ...u, role: newRole }
              : u
          )
        );

        // Emit WebSocket event
        if (socket) {
          socket.emit('role_changed', {
            userId,
            eventId: event._id,
            newRole,
            oldRole: response.data.data.oldRole,
            changedBy: user.username
          });
        }
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error?.message || 'Failed to change role';
      setError(errorMsg);
      setTimeout(() => setError(''), 4000);
    }
  };

  const handleUpdateSettings = async (settings) => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const response = await axios.put('/api/admin/event/settings', settings, { headers });

      if (response.data.success) {
        // Emit start_countdown to restart timers across clients/server
        if (socket) {
          socket.emit('start_countdown', {
            eventId: response.data.data._id, // Use ID from response
            drawDateTime: settings.drawDateTime
          });

          // Update local event state
          setCurrentEvent(prev => ({
            ...prev,
            ...response.data.data // Merge updated fields
          }));
        }
        alert('Settings updated successfully!');
      }
    } catch (err) {
      console.error('Error updating settings:', err);
      alert('Failed to update settings');
    }
  };

  return (
    <motion.div
      className="admin-dashboard"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Header */}
      <header className="admin-header">
        <div className="admin-header-left">
          <h1>Admin Dashboard</h1>
          <span className="admin-subtitle">Manage your Cigarette Santa event</span>
        </div>
        <div className="admin-header-right">
          <span className="user-badge">
            {user?.name}
            <RoleBadge role="admin" showLabel={false} />
          </span>
          <button className="btn btn-secondary btn-small" onClick={() => navigate('/')}>
            Back to Main
          </button>
          <button className="btn btn-secondary btn-small" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* Error Banner */}
      {error && (
        <div className="error-banner">
          <span>⚠️ {error}</span>
        </div>
      )}

      {/* Content */}
      <div className="admin-content">
        {/* Tab Navigation */}
        <nav className="admin-tabs">
          <button
            className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            👥 User Management
          </button>
          <button
            className={`tab-btn ${activeTab === 'event' ? 'active' : ''}`}
            onClick={() => setActiveTab('event')}
          >
            📊 Event Overview
          </button>
        </nav>

        {/* Tab Content */}
        <div className="admin-panel">
          {loading ? (
            <div className="loading-state">
              <p>Loading dashboard...</p>
            </div>
          ) : activeTab === 'users' ? (
            <UserManagementTable
              users={users}
              stats={stats}
              onRoleChange={handleRoleChange}
              currentUserId={user?.id}
            />
          ) : (
            <EventOverview event={currentEvent || event} stats={stats} onUpdateSettings={handleUpdateSettings} />
          )}
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Render event settings and participant statistics with an editable scheduled draw time.
 *
 * Renders a form for viewing and updating the event's scheduled draw time and status, and displays participant counts with icons.
 *
 * @param {Object} props
 * @param {Object} [props.event] - Event data; uses these fields if present:
 *   - {string} [title] - Event title.
 *   - {string} [drawDateTime] - Scheduled draw time as an ISO datetime string.
 *   - {boolean} [isDrawCompleted] - Whether the draw has completed.
 * @param {Object} [props.stats] - Participant statistics:
 *   - {number} admin - Number of admins.
 *   - {number} participants - Number of participants.
 *   - {number} viewers - Number of viewers.
 *   - {number} total - Total number of users.
 * @param {Function} props.onUpdateSettings - Called when the settings form is submitted; receives an object `{ drawDateTime }` where `drawDateTime` is a `datetime-local` formatted string.
 * @returns {JSX.Element} The EventOverview UI component.
 */
function EventOverview({ event, stats, onUpdateSettings }) {
  // Helper to get current datetime in local ISO format for datetime-local input
  const getCurrentDateTimeLocal = () => {
    const now = new Date();
    // Adjust for timezone offset to get local time in ISO format
    const offset = now.getTimezoneOffset() * 60000;
    return new Date(now - offset).toISOString().slice(0, 16);
  };

  const [drawDateTime, setDrawDateTime] = useState(
    event?.drawDateTime
      ? new Date(event.drawDateTime).toISOString().slice(0, 16)
      : getCurrentDateTimeLocal()
  );
  const [loading, setLoading] = useState(false);

  // Update local state if event prop changes
  useEffect(() => {
    if (event?.drawDateTime) {
      setDrawDateTime(new Date(event.drawDateTime).toISOString().slice(0, 16));
    } else {
      // Default to current time if no draw time is set
      setDrawDateTime(getCurrentDateTimeLocal());
    }
  }, [event]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onUpdateSettings({ drawDateTime });
    setLoading(false);
  };

  return (
    <div className="event-overview">
      <div className="overview-card">
        <h2>📅 Event Settings</h2>
        <form onSubmit={handleSubmit} className="overview-grid">
          <div className="overview-item">
            <label>Event Title</label>
            <p>{event?.title || 'Secret Santa'}</p>
          </div>
          <div className="overview-item">
            <label>Draw Status</label>
            <p className={event?.isDrawCompleted ? 'status-completed' : 'status-pending'}>
              {event?.isDrawCompleted ? '✅ Completed' : '⏳ Not Started'}
            </p>
          </div>
          <div className="overview-item full-width">
            <label htmlFor="drawTime">Scheduled Draw Time</label>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <input
                type="datetime-local"
                id="drawTime"
                value={drawDateTime}
                onChange={(e) => setDrawDateTime(e.target.value)}
                className="form-input"
                required
              />
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Updating...' : 'Update Timer'}
              </button>
            </div>
            <small style={{ color: 'var(--color-light-gold)', marginTop: '0.5rem', display: 'block' }}>
              The draw will automatically trigger at this time.
            </small>
          </div>
        </form>
      </div>

      <div className="overview-card">
        <h2>👥 Participant Statistics</h2>
        {stats && (
          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-icon">
                <AnimatedIcon src="https://cdn.lordicon.com/qhgmphtg.json" trigger="hover" size={40} colors="primary:#979dac,secondary:#0466c8" />
              </div>
              <div className="stat-content">
                <span className="stat-label">Admin</span>
                <span className="stat-value">{stats.admin}</span>
              </div>
            </div>
            <div className="stat-box">
              <div className="stat-icon">
                <AnimatedIcon src="https://cdn.lordicon.com/lupuorrc.json" trigger="hover" size={40} colors="primary:#0466c8,secondary:#979dac" />
              </div>
              <div className="stat-content">
                <span className="stat-label">Participants</span>
                <span className="stat-value">{stats.participants}</span>
              </div>
            </div>
            <div className="stat-box">
              <div className="stat-icon">
                <AnimatedIcon src="https://cdn.lordicon.com/vfczflna.json" trigger="hover" size={40} colors="primary:#0353a4,secondary:#5c677d" />
              </div>
              <div className="stat-content">
                <span className="stat-label">Viewers</span>
                <span className="stat-value">{stats.viewers}</span>
              </div>
            </div>
            <div className="stat-box">
              <div className="stat-icon">
                <AnimatedIcon src="https://cdn.lordicon.com/huwchbks.json" trigger="hover" size={40} colors="primary:#0466c8,secondary:#ffffff" />
              </div>
              <div className="stat-content">
                <span className="stat-label">Total Users</span>
                <span className="stat-value">{stats.total}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;