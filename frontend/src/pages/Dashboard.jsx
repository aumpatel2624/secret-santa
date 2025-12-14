import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { io } from 'socket.io-client';
import { motion } from 'framer-motion';
import ChatPanel from '../components/ChatPanel';
import ParticipantsList from '../components/ParticipantsList';
import CountdownTimer from '../components/CountdownTimer';
import DrawSection from '../components/DrawSection';
import AnimatedIcon from '../components/AnimatedIcon';
import './Dashboard.css';

/**
 * Render the main Dashboard UI for the Secret Santa event, managing data loading, real-time updates, and user interactions.
 *
 * Manages fetching initial event/participants/messages/assignment, establishes a WebSocket connection for live updates
 * (messages, participant status, role and event setting changes, draw events), and provides handlers for sending chat messages,
 * revealing assignments, and triggering the draw. Renders header, sidebar (draw controls and participants), countdown timer, and chat.
 *
 * @param {Object} user - Current user object; expected shape includes `id`, `name`, `role`, and optional `profilePicture`.
 * @param {Function} onLogout - Callback invoked when the user requests to log out.
 * @returns {JSX.Element} The Dashboard component's rendered UI.
 */
function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();
  // ... existing state ...
  const [event, setEvent] = useState(null);
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [assignment, setAssignment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    // ... existing useEffect fetchInitialData ...
    const fetchInitialData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        // Fetch event
        const eventRes = await axios.get('/api/events/current', { headers });
        setEvent(eventRes.data.event);

        // Fetch participants
        const usersRes = await axios.get('/api/users', { headers });
        setParticipants(usersRes.data.users);

        // Fetch messages
        const messagesRes = await axios.get('/api/messages', { headers });
        setMessages(messagesRes.data.messages);

        // Try to fetch assignment
        try {
          const assignmentRes = await axios.get('/api/assignments/my-assignment', { headers });
          setAssignment(assignmentRes.data.assignment);
        } catch (err) {
          // No assignment yet
          setAssignment(null);
        }

        setLoading(false);
      } catch (err) {
        setError('Failed to load event data');
        setLoading(false);
      }
    };

    fetchInitialData();
  }, [token]);

  useEffect(() => {
    // ... existing useEffect socket ...
    if (!event) return;

    // Connect to WebSocket
    const newSocket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000', {
      auth: { token },
      transports: ['websocket']
    });

    // Join event
    newSocket.emit('user_join', {
      userId: user.id,
      eventId: event._id
    });

    // Listen for messages
    newSocket.on('new_message', (message) => {
      setMessages(prev => [...prev, message]);
    });

    // Listen for status updates
    newSocket.on('status_update', (data) => {
      setParticipants(prev =>
        prev.map(p =>
          p._id === data.userId ? { ...p, isOnline: data.isOnline } : p
        )
      );
    });

    // Listen for draw completion
    newSocket.on('draw_complete', (data) => {
      alert(data.message);
      // Update event state to show draw is completed
      setEvent(prev => prev ? { ...prev, isDrawCompleted: true } : prev);
      // Refresh assignment
      fetchAssignment();
    });

    // Listen for timer updates
    newSocket.on('timer_update', (timer) => {
      // Timer update handled by CountdownTimer component
    });

    // Listen for draw errors
    newSocket.on('draw_error', (data) => {
      alert(`Error: ${data.message}`);
    });

    // Listen for role changes (update participants list)
    newSocket.on('user_role_updated', (data) => {
      setParticipants(prev =>
        prev.map(p =>
          p._id === data.userId
            ? { ...p, role: data.newRole }
            : p
        )
      );
    });

    // Listen for your own role change
    newSocket.on('your_role_changed', (data) => {
      // Update current user's role
      const updatedUser = { ...user, role: data.newRole };
      localStorage.setItem('user', JSON.stringify(updatedUser));

      // Show notification
      alert(data.message);

      // Redirect if demoted from admin
      if (data.newRole !== 'admin' && window.location.pathname === '/admin/dashboard') {
        navigate('/');
      }
    });

    // Listen for event settings updates (title, draw time)
    newSocket.on('event_settings_updated', (data) => {
      setEvent(prev => ({
        ...prev,
        title: data.title,
        drawDateTime: data.drawDateTime
      }));
    });

    // Start countdown
    if (event.drawDateTime) {
      newSocket.emit('start_countdown', {
        eventId: event._id,
        drawDateTime: event.drawDateTime
      });
    }

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [event, user, token]);

  const fetchAssignment = async () => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const assignmentRes = await axios.get('/api/assignments/my-assignment', { headers });
      setAssignment(assignmentRes.data.assignment);
    } catch (err) {
      setAssignment(null);
    }
  };

  const handleSendMessage = async (content) => {
    if (!content.trim() || !socket) return;

    // Emit via socket for real-time delivery
    socket.emit('send_message', {
      userId: user.id,
      eventId: event._id,
      content: content.trim(),
      senderName: user.name
    });

    // Clear input handled by ChatPanel component
  };

  const handleRevealAssignment = async () => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      await axios.post('/api/assignments/reveal', {}, { headers });
      fetchAssignment();
    } catch (err) {
      alert('Failed to reveal assignment');
    }
  };

  const handleTriggerDraw = () => {
    if (socket && event) {
      socket.emit('trigger_draw', {
        eventId: event._id
      });
    }
  };

  if (error) {
    return (
      <div className="dashboard-error">
        <p>{error}</p>
        <button className="btn btn-primary" onClick={() => navigate('/login')}>
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <motion.div
      className="dashboard"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <header className="dashboard-header">
        <div className="header-left">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AnimatedIcon src="https://cdn.lordicon.com/lupuorrc.json" trigger="loop" size={40} colors="primary:#ffc107,secondary:#ffffff" />
            <h1>Holiday Secret Santa</h1>
          </div>
        </div>
        <div className="header-right">
          <div className="user-pill" onClick={() => navigate('/profile')} style={{ cursor: 'pointer' }} title="View Profile">
            {user?.profilePicture ? (
              <img
                src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${user.profilePicture}`}
                alt={user?.name}
                className="user-avatar-img"
              />
            ) : (
              <div className="user-avatar-small">{user?.name?.charAt(0).toUpperCase()}</div>
            )}
            <span className="user-name">{user?.name}</span>
          </div>
          {user?.role === 'admin' && (
            <button
              className="btn btn-primary btn-sm"
              onClick={() => navigate('/admin/dashboard')}
              title="Admin Dashboard"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AnimatedIcon src="https://cdn.lordicon.com/qhgmphtg.json" trigger="hover" size={20} colors="primary:#ffffff,secondary:#ffc107" />
                <span>Admin Panel</span>
              </div>
            </button>
          )}
          <button className="btn btn-secondary" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <motion.div
        className="dashboard-content"
        layoutId="main-content-box"
      >
        <motion.aside
          className="sidebar"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {event && (
            <DrawSection
              assignment={assignment}
              isDrawCompleted={event?.isDrawCompleted}
              onReveal={handleRevealAssignment}
              onTriggerDraw={handleTriggerDraw}
              user={user}
            />
          )}

          <ParticipantsList participants={participants} isLoading={loading} />
        </motion.aside>

        <motion.main
          className="main-content"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          {/* Countdown Timer - Always above the chat */}
          {event && (
            <div className="countdown-above-chat">
              <CountdownTimer
                drawDateTime={event?.drawDateTime}
                isDrawCompleted={event?.isDrawCompleted}
                socket={socket}
                eventId={event?._id}
              />
            </div>
          )}

          <ChatPanel
            messages={messages}
            onSendMessage={handleSendMessage}
            currentUserId={user?.id}
          />
        </motion.main>
      </motion.div>
    </motion.div>
  );
}

export default Dashboard;