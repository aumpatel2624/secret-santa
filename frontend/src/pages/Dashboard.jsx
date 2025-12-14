import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { io } from 'socket.io-client';
import ChatPanel from '../components/ChatPanel';
import ParticipantsList from '../components/ParticipantsList';
import CountdownTimer from '../components/CountdownTimer';
import DrawSection from '../components/DrawSection';
import './Dashboard.css';

function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [assignment, setAssignment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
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

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading event...</p>
      </div>
    );
  }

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
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>🎁 {event?.title}</h1>
        </div>
        <div className="header-right">
          <span className="user-info">{user?.name}</span>
          {user?.role === 'admin' && (
            <button
              className="btn btn-primary btn-sm"
              onClick={() => navigate('/admin/dashboard')}
              title="Admin Dashboard"
            >
              👑 Admin Panel
            </button>
          )}
          <button className="btn btn-secondary" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <aside className="sidebar">
          <CountdownTimer
            drawDateTime={event?.drawDateTime}
            isDrawCompleted={event?.isDrawCompleted}
            socket={socket}
            eventId={event?._id}
          />

          <DrawSection
            assignment={assignment}
            isDrawCompleted={event?.isDrawCompleted}
            onReveal={handleRevealAssignment}
            onTriggerDraw={handleTriggerDraw}
            user={user}
          />

          <ParticipantsList participants={participants} />
        </aside>

        <main className="main-content">
          <ChatPanel
            messages={messages}
            onSendMessage={handleSendMessage}
            currentUserId={user?.id}
          />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
