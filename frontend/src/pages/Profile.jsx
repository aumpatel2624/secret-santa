import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import AnimatedIcon from '../components/AnimatedIcon';
import './Profile.css';

/**
 * Render the user's profile page with picture management, account details, and tips.
 *
 * @param {{name?: string, username?: string, email?: string, role?: string, profilePicture?: string}} user - Current user object; fields used: `name`, `username`, `email`, `role`, and `profilePicture`.
 * @param {(updatedUser: Object) => void} [onUserUpdate] - Optional callback invoked with the updated user object when the profile picture is changed or removed.
 * @returns {JSX.Element} The Profile page component.
 */
function Profile({ user, onUserUpdate }) {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const token = localStorage.getItem('token');

    const [profilePicture, setProfilePicture] = useState(user?.profilePicture || null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [userData, setUserData] = useState(user);

    // Fetch latest user data
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await axios.get('/api/auth/me', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.data.success) {
                    setUserData(response.data.user);
                    setProfilePicture(response.data.user.profilePicture);
                }
            } catch (error) {
                console.error('Error fetching user data:', error);
            }
        };
        fetchUserData();
    }, [token]);

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
            if (!allowedTypes.includes(file.type)) {
                setMessage({ type: 'error', text: 'Please upload a valid image file (JPEG, PNG, GIF, or WebP)' });
                return;
            }

            // Validate file size (5MB)
            if (file.size > 5 * 1024 * 1024) {
                setMessage({ type: 'error', text: 'Image size must be less than 5MB' });
                return;
            }

            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
            setMessage({ type: '', text: '' });
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) {
            setMessage({ type: 'error', text: 'Please select an image first' });
            return;
        }

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const formData = new FormData();
            formData.append('profilePicture', selectedFile);

            const response = await axios.post('/api/auth/profile-picture', formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });

            if (response.data.success) {
                setProfilePicture(response.data.profilePicture);
                setPreviewUrl(null);
                setSelectedFile(null);
                setMessage({ type: 'success', text: 'Profile picture updated successfully!' });

                // Update user in localStorage and parent component
                const updatedUser = { ...userData, profilePicture: response.data.profilePicture };
                localStorage.setItem('user', JSON.stringify(updatedUser));
                setUserData(updatedUser);
                if (onUserUpdate) {
                    onUserUpdate(updatedUser);
                }
            }
        } catch (error) {
            const errorMsg = error.response?.data?.error?.message || 'Failed to upload profile picture';
            setMessage({ type: 'error', text: errorMsg });
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveProfilePicture = async () => {
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await axios.delete('/api/auth/profile-picture', {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.data.success) {
                setProfilePicture(null);
                setPreviewUrl(null);
                setSelectedFile(null);
                setMessage({ type: 'success', text: 'Profile picture removed successfully!' });

                // Update user in localStorage and parent component
                const updatedUser = { ...userData, profilePicture: null };
                localStorage.setItem('user', JSON.stringify(updatedUser));
                setUserData(updatedUser);
                if (onUserUpdate) {
                    onUserUpdate(updatedUser);
                }
            }
        } catch (error) {
            const errorMsg = error.response?.data?.error?.message || 'Failed to remove profile picture';
            setMessage({ type: 'error', text: errorMsg });
        } finally {
            setLoading(false);
        }
    };

    const handleCancelPreview = () => {
        setPreviewUrl(null);
        setSelectedFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const getProfileImageUrl = () => {
        if (previewUrl) return previewUrl;
        if (profilePicture) {
            // If it's a relative path, prepend the API URL
            if (profilePicture.startsWith('/')) {
                return `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${profilePicture}`;
            }
            return profilePicture;
        }
        return null;
    };

    const getRoleBadgeClass = () => {
        switch (userData?.role) {
            case 'admin': return 'role-badge admin';
            case 'participant': return 'role-badge participant';
            case 'viewer': return 'role-badge viewer';
            default: return 'role-badge';
        }
    };

    return (
        <motion.div
            className="profile-page"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
            <header className="profile-header">
                <button className="back-button" onClick={() => navigate('/')}>
                    <AnimatedIcon
                        src="https://cdn.lordicon.com/zmkotitn.json"
                        trigger="hover"
                        size={24}
                        colors="primary:#ffffff"
                    />
                    <span>Back to Dashboard</span>
                </button>
                <h1>My Profile</h1>
                <div className="header-spacer"></div>
            </header>

            <div className="profile-content">
                <motion.div
                    className="profile-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    {/* Profile Picture Section */}
                    <div className="profile-picture-section">
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileSelect}
                            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                            style={{ display: 'none' }}
                            disabled={loading}
                        />

                        <motion.div
                            className="profile-picture-large"
                            whileHover={{ scale: 1.02 }}
                        >
                            {getProfileImageUrl() ? (
                                <img src={getProfileImageUrl()} alt="Profile" className="profile-image" />
                            ) : (
                                <div className="profile-initials">
                                    {userData?.name?.charAt(0).toUpperCase()}
                                </div>
                            )}

                            <motion.button
                                className="edit-overlay"
                                onClick={() => fileInputRef.current?.click()}
                                whileHover={{ opacity: 1 }}
                                disabled={loading}
                            >
                                <AnimatedIcon
                                    src="https://cdn.lordicon.com/vixtkkbk.json"
                                    trigger="hover"
                                    size={32}
                                    colors="primary:#ffffff"
                                />
                                <span>Change Photo</span>
                            </motion.button>
                        </motion.div>

                        {/* Action Buttons */}
                        <div className="profile-picture-actions">
                            {previewUrl ? (
                                <>
                                    <motion.button
                                        className="btn btn-primary"
                                        onClick={handleUpload}
                                        disabled={loading}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        {loading ? (
                                            <span className="loading-text">
                                                <span className="spinner-small"></span>
                                                Uploading...
                                            </span>
                                        ) : (
                                            <>
                                                <AnimatedIcon
                                                    src="https://cdn.lordicon.com/jgnvfzqg.json"
                                                    trigger="hover"
                                                    size={20}
                                                    colors="primary:#ffffff"
                                                />
                                                Save Photo
                                            </>
                                        )}
                                    </motion.button>
                                    <motion.button
                                        className="btn btn-secondary"
                                        onClick={handleCancelPreview}
                                        disabled={loading}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        Cancel
                                    </motion.button>
                                </>
                            ) : (
                                <>
                                    <motion.button
                                        className="btn btn-primary"
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={loading}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <AnimatedIcon
                                            src="https://cdn.lordicon.com/smwmetfi.json"
                                            trigger="hover"
                                            size={20}
                                            colors="primary:#ffffff"
                                        />
                                        {profilePicture ? 'Change Photo' : 'Upload Photo'}
                                    </motion.button>
                                    {profilePicture && (
                                        <motion.button
                                            className="btn btn-danger"
                                            onClick={handleRemoveProfilePicture}
                                            disabled={loading}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            {loading ? 'Removing...' : 'Remove Photo'}
                                        </motion.button>
                                    )}
                                </>
                            )}
                        </div>

                        {/* Message Display */}
                        {message.text && (
                            <motion.div
                                className={`message ${message.type}`}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                {message.type === 'success' ? '✓' : '✕'} {message.text}
                            </motion.div>
                        )}
                    </div>

                    {/* User Info Section */}
                    <div className="user-info-section">
                        <div className="info-header">
                            <h2>{userData?.name}</h2>
                            <span className={getRoleBadgeClass()}>
                                {userData?.role?.charAt(0).toUpperCase() + userData?.role?.slice(1)}
                            </span>
                        </div>

                        <div className="info-grid">
                            <div className="info-item">
                                <div className="info-icon">
                                    <AnimatedIcon
                                        src="https://cdn.lordicon.com/dxjqoygy.json"
                                        trigger="hover"
                                        size={24}
                                        colors="primary:#0466c8,secondary:#979dac"
                                    />
                                </div>
                                <div className="info-content">
                                    <label>Username</label>
                                    <span>@{userData?.username}</span>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <AnimatedIcon
                                        src="https://cdn.lordicon.com/diihvcfp.json"
                                        trigger="hover"
                                        size={24}
                                        colors="primary:#0466c8,secondary:#979dac"
                                    />
                                </div>
                                <div className="info-content">
                                    <label>Email</label>
                                    <span>{userData?.email}</span>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <AnimatedIcon
                                        src="https://cdn.lordicon.com/hrjifpbq.json"
                                        trigger="hover"
                                        size={24}
                                        colors="primary:#0466c8,secondary:#979dac"
                                    />
                                </div>
                                <div className="info-content">
                                    <label>Status</label>
                                    <span className="status-online">
                                        <span className="status-dot"></span>
                                        Online
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Tips Section */}
                <motion.div
                    className="tips-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <h3>
                        <AnimatedIcon
                            src="https://cdn.lordicon.com/nocovwne.json"
                            trigger="loop"
                            size={24}
                            colors="primary:#ffc107,secondary:#0466c8"
                        />
                        Profile Tips
                    </h3>
                    <ul>
                        <li>Upload a clear photo of yourself so others can recognize you</li>
                        <li>Supported formats: JPEG, PNG, GIF, WebP</li>
                        <li>Maximum file size: 5MB</li>
                        <li>Square images work best for profile pictures</li>
                    </ul>
                </motion.div>
            </div>
        </motion.div>
    );
}

export default Profile;