import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';
import RoleBadge from '../components/RoleBadge';
import UserManagementTable from '../components/admin/UserManagementTable';
import './AdminDashboard.css';

function AdminDashboard({ user, event, onLogout }) {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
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

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
        <div className="admin-header-left">
          <h1>Admin Dashboard</h1>
          <span className="admin-subtitle">Manage your Secret Santa event</span>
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
            <EventOverview event={event} stats={stats} />
          )}
        </div>
      </div>
    </div>
  );
}

function EventOverview({ event, stats }) {
  return (
    <div className="event-overview">
      <div className="overview-card">
        <h2>📅 Event Details</h2>
        <div className="overview-grid">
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
          <div className="overview-item">
            <label>Draw DateTime</label>
            <p>{event?.drawDateTime ? new Date(event.drawDateTime).toLocaleString() : 'TBD'}</p>
          </div>
        </div>
      </div>

      <div className="overview-card">
        <h2>👥 Participant Statistics</h2>
        {stats && (
          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-icon">👑</div>
              <div className="stat-content">
                <span className="stat-label">Admin</span>
                <span className="stat-value">{stats.admin}</span>
              </div>
            </div>
            <div className="stat-box">
              <div className="stat-icon">🎁</div>
              <div className="stat-content">
                <span className="stat-label">Participants</span>
                <span className="stat-value">{stats.participants}</span>
              </div>
            </div>
            <div className="stat-box">
              <div className="stat-icon">👁️</div>
              <div className="stat-content">
                <span className="stat-label">Viewers</span>
                <span className="stat-value">{stats.viewers}</span>
              </div>
            </div>
            <div className="stat-box">
              <div className="stat-icon">∑</div>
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
