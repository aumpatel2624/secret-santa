import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import AnimatedIcon from '../components/AnimatedIcon';
import './Auth.css';

/**
 * Render the login UI and handle user authentication.
 *
 * Renders a controlled username/password form with inline error display, password visibility toggle,
 * and animated UI elements. On successful authentication the component calls `onLogin` with the
 * authentication token and user object and navigates to the application root; on failure it displays
 * the server-provided error message (or a default message).
 *
 * @param {(token: string, user: object) => void} onLogin - Callback invoked with the auth token and user object after a successful login.
 * @returns {JSX.Element} The login form component.
 */
function Login({ onLogin }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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

    try {
      const response = await axios.post('/api/auth/login', formData);
      if (response.data.success) {
        onLogin(response.data.token, response.data.user);
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <motion.div
        className="auth-card"
        layoutId="main-content-box"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="auth-header">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <AnimatedIcon
              src="https://raw.githubusercontent.com/nimblehq/Lottie-iOS/master/santa.json"
              trigger="loop"
              size={120}
              colors="primary:#0466c8,secondary:#ffffff"
            />
          </div>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            Cigarette Santa
          </motion.h1>
          <p>Welcome back! Ready to light one up?</p>
        </div>

        {error && (
          <motion.div
            className="error-banner"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <div className="password-input-wrapper">
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
                required
                disabled={loading}
              />
              <div className="input-icon-right">
                <AnimatedIcon
                  src="https://cdn.lordicon.com/dxjqoygy.json"
                  trigger="hover"
                  size={24}
                  colors="primary:#979dac,secondary:#0466c8"
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                disabled={loading}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <AnimatedIcon
                  src={showPassword ? "https://cdn.lordicon.com/vfczflna.json" : "https://cdn.lordicon.com/fmjvulyw.json"}
                  trigger="click"
                  size={24}
                  colors="primary:#0353a4,secondary:#979dac"
                  target=".password-toggle-btn"
                />
              </button>
            </div>
          </div>

          <motion.button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                Loading...
              </span>
            ) : 'Login'}
          </motion.button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;