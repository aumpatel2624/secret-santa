import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import AnimatedIcon from '../components/AnimatedIcon';
import './Auth.css';

/**
 * Renders the signup form and handles user registration, including optional profile picture selection, client-side validation, and submission.
 * @param {{ onSignup: (token: string, user: object) => void }} props - Component props.
 * @param {function(string, object)} props.onSignup - Callback invoked with the authentication token and user object after a successful signup.
 * @returns {JSX.Element} The Signup React component.
 */
function Signup({ onSignup }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: 'participant'
  });
  const [profilePicture, setProfilePicture] = useState(null);
  const [profilePreview, setProfilePreview] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        setError('Please upload a valid image file (JPEG, PNG, GIF, or WebP)');
        return;
      }

      // Validate file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be less than 5MB');
        return;
      }

      setProfilePicture(file);
      setProfilePreview(URL.createObjectURL(file));
      setError('');
    }
  };

  const handleRemoveProfilePicture = () => {
    setProfilePicture(null);
    setProfilePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleProfileClick = () => {
    fileInputRef.current?.click();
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
      // Use FormData for file upload
      const submitData = new FormData();
      submitData.append('name', formData.name);
      submitData.append('email', formData.email);
      submitData.append('username', formData.username);
      submitData.append('password', formData.password);
      submitData.append('role', formData.role);

      if (profilePicture) {
        submitData.append('profilePicture', profilePicture);
      }

      const response = await axios.post('/api/auth/signup', submitData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        const user = response.data.user;
        const isFirstUser = response.data.isFirstUser;

        // Show welcome message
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
          <h1>Cigarette Santa</h1>
          <p>Join the crew!</p>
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
          {/* Profile Picture Upload */}
          <div className="profile-picture-upload">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleProfilePictureChange}
              accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
              style={{ display: 'none' }}
              disabled={loading}
            />
            <motion.div
              className="profile-picture-container"
              onClick={handleProfileClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {profilePreview ? (
                <>
                  <img src={profilePreview} alt="Profile preview" className="profile-preview" />
                  <motion.button
                    type="button"
                    className="remove-profile-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveProfilePicture();
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Remove profile picture"
                  >
                    ✕
                  </motion.button>
                </>
              ) : (
                <div className="profile-placeholder">
                  <AnimatedIcon
                    src="https://cdn.lordicon.com/jdalicnn.json"
                    trigger="hover"
                    size={48}
                    colors="primary:#979dac,secondary:#0466c8"
                  />
                  <span>Add Photo</span>
                </div>
              )}
              <div className="profile-overlay">
                <AnimatedIcon
                  src="https://cdn.lordicon.com/vixtkkbk.json"
                  trigger="hover"
                  size={24}
                  colors="primary:#ffffff"
                />
              </div>
            </motion.div>
            <p className="profile-hint">Optional: Add a profile picture</p>
          </div>

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <div className="password-input-wrapper">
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
              <div className="input-icon-right">
                <AnimatedIcon src="https://cdn.lordicon.com/bgebyztw.json" size={20} colors="primary:#979dac,secondary:#0466c8" />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <div className="password-input-wrapper">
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
              <div className="input-icon-right">
                <AnimatedIcon src="https://cdn.lordicon.com/diihvcfp.json" size={20} colors="primary:#979dac,secondary:#0466c8" />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <div className="password-input-wrapper">
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Choose a username"
                required
                disabled={loading}
              />
              <div className="input-icon-right">
                <AnimatedIcon src="https://cdn.lordicon.com/dxjqoygy.json" size={20} colors="primary:#979dac,secondary:#0466c8" />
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
                placeholder="Minimum 8 characters"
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

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"} // Fixed: was hardcoded type="text"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
                disabled={loading}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                <AnimatedIcon
                  src={showConfirmPassword ? "https://cdn.lordicon.com/vfczflna.json" : "https://cdn.lordicon.com/fmjvulyw.json"}
                  trigger="click"
                  size={24}
                  colors="primary:#0353a4,secondary:#979dac"
                  target=".password-toggle-btn"
                />
              </button>
            </div>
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
                  <span className="role-icon">
                    <AnimatedIcon src="https://cdn.lordicon.com/lupuorrc.json" size={40} colors="primary:#0466c8,secondary:#979dac" />
                  </span>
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
                  <span className="role-icon">
                    <AnimatedIcon src="https://cdn.lordicon.com/tyouncul.json" size={40} colors="primary:#5c677d,secondary:#979dac" />
                  </span>
                  <span className="role-text">
                    <strong>Viewer</strong>
                    <small>Watch without participating</small>
                  </span>
                </label>
              </div>
            </div>
          </div>

          <motion.button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </motion.button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
      </motion.div>
    </div>
  );
}

export default Signup;