import { useState, useEffect } from 'react';
import AnimatedIcon from './AnimatedIcon';
import './CountdownTimer.css';

function CountdownTimer({ drawDateTime, isDrawCompleted, socket, eventId }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    if (!socket) return;

    socket.on('timer_update', (timer) => {
      setTimeLeft(timer);
    });

    return () => {
      socket.off('timer_update');
    };
  }, [socket]);

  if (isDrawCompleted) {
    return (
      <div className="countdown-card completed">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <AnimatedIcon src="https://cdn.lordicon.com/nulclrji.json" trigger="loop" size={50} colors="primary:#e53935,secondary:#ffc107" />
          <h3>Names Drawn!</h3>
        </div>
        <p>The Secret Santa drawing is complete!</p>
      </div>
    );
  }

  return (
    <div className="countdown-card">
      <h3>Time Until Draw</h3>
      <div className="countdown-display">
        <div className="time-unit">
          <span className="time-value">{String(timeLeft.days).padStart(2, '0')}</span>
          <span className="time-label">Days</span>
        </div>
        <span className="separator">:</span>
        <div className="time-unit">
          <span className="time-value">{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="time-label">Hours</span>
        </div>
        <span className="separator">:</span>
        <div className="time-unit">
          <span className="time-value">{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className="time-label">Minutes</span>
        </div>
        <span className="separator">:</span>
        <div className="time-unit">
          <span className="time-value">{String(timeLeft.seconds).padStart(2, '0')}</span>
          <span className="time-label">Seconds</span>
        </div>
      </div>
    </div>
  );
}

export default CountdownTimer;
