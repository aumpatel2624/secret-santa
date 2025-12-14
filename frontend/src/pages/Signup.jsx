import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

function Signup({ onSignup }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: 'participant'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('/api/auth/signup', {
        name: formData.name,
        email: formData.email,
        username: formData.username,
        password: formData.password,
        role: formData.role
      });

      if (response.data.success) {
        const user = response.data.user;
        const isFirstUser = response.data.isFirstUser;

        // Show welcome message based on role and whether they're first user
        if (isFirstUser) {
          setError(`Welcome! You are the event organizer (Admin)!`);
          setTimeout(() => {
            onSignup(response.data.token, user);
            navigate('/');
          }, 2000);
        } else {
          onSignup(response.data.token, user);
          navigate('/');
        }
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error?.message || 'Signup failed. Please try again.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>🎁 Secret Santa</h1>
          <p>Join the fun!</p>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Choose a username (3-20 chars, alphanumeric + underscore)"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group role-selection">
            <label>How would you like to participate?</label>
            <div className="role-options">
              <div className="role-option">
                <input
                  type="radio"
                  id="participant"
                  name="role"
                  value="participant"
                  checked={formData.role === 'participant'}
                  onChange={handleChange}
                  disabled={loading}
                />
                <label htmlFor="participant" className="role-label">
                  <span className="role-icon">🎁</span>
                  <span className="role-text">
                    <strong>Participant</strong>
                    <small>Join the gift exchange</small>
                  </span>
                </label>
              </div>

              <div className="role-option">
                <input
                  type="radio"
                  id="viewer"
                  name="role"
                  value="viewer"
                  checked={formData.role === 'viewer'}
                  onChange={handleChange}
                  disabled={loading}
                />
                <label htmlFor="viewer" className="role-label">
                  <span className="role-icon">👁️</span>
                  <span className="role-text">
                    <strong>Viewer</strong>
                    <small>Watch without participating</small>
                  </span>
                </label>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
