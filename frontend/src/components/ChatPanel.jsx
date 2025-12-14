import { useState, useEffect, useRef } from 'react';
import AnimatedIcon from './AnimatedIcon';
import { motion } from 'framer-motion';
import './ChatPanel.css';

function ChatPanel({ messages, onSendMessage, currentUserId }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    setLoading(true);
    onSendMessage(input);
    setInput('');
    setLoading(false);
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AnimatedIcon src="https://cdn.lordicon.com/fdxqrdfe.json" trigger="hover" size={28} colors="primary:#ffffff,secondary:#fffdd0" />
          <h2>Group Chat</h2>
        </div>
        <span className="message-count">{messages.length} messages</span>
      </div>

      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="empty-chat">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
              <AnimatedIcon src="https://cdn.lordicon.com/uqpazftn.json" trigger="loop" size={60} colors="primary:#43a047,secondary:#1a4d2e" />
              <p>No messages yet. Be the first to say hello!</p>
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <motion.div
              key={msg._id || idx}
              className={`message ${msg.senderId === currentUserId ? 'own-message' : 'other-message'}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <div className="message-content">
                <p className="message-sender">{msg.senderName}</p>
                <p className="message-text">{msg.content}</p>
                <span className="message-time">{formatTime(msg.timestamp)}</span>
              </div>
            </motion.div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="chat-input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message... (max 500 chars)"
          maxLength="500"
          disabled={loading}
          className="chat-input"
        />
        <button type="submit" className="btn btn-primary" disabled={loading || !input.trim()}>
          {loading ? '...' : 'Send'}
        </button>
      </form>
    </div>
  );
}

export default ChatPanel;
