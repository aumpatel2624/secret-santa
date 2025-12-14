import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import './App.css';

import { AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

/**
 * Render animated application routes with authentication and admin access control.
 *
 * Renders route definitions wrapped in AnimatePresence so route transitions are animated,
 * and enforces redirects based on authentication status and admin role.
 *
 * @param {Object} props
 * @param {boolean} props.isAuthenticated - Whether a user is currently authenticated.
 * @param {function(string, Object):void} props.handleLogin - Handler invoked after a successful login/signup; receives token and user data.
 * @param {function():void} props.handleLogout - Handler to log the current user out.
 * @param {Object|null} props.user - Current user object or null when not set.
 * @param {function(Object|null):void} props.setUser - Setter to update the current user.
 * @param {Object|null} props.event - Current event object or null when not set.
 * @param {function(Object|null):void} props.setEvent - Setter to update the current event.
 * @param {boolean} props.isAdmin - Whether the current user has an admin role.
 * @returns {JSX.Element} The route tree with animated transitions and access guards.
 */
function AnimatedRoutes({ isAuthenticated, handleLogin, handleLogout, user, setUser, event, setEvent, isAdmin }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/" /> : <Login onLogin={handleLogin} />}
        />
        <Route
          path="/signup"
          element={isAuthenticated ? <Navigate to="/" /> : <Signup onSignup={handleLogin} />}
        />
        <Route
          path="/admin/dashboard"
          element={
            isAuthenticated && isAdmin ? (
              <AdminDashboard user={user} event={event} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Dashboard user={user} event={event} onSetEvent={setEvent} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/profile"
          element={
            isAuthenticated ? (
              <Profile user={user} onUserUpdate={setUser} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

/**
 * Root application component that manages authentication state and renders routing.
 *
 * On mount, initializes authentication and current user from localStorage and shows
 * a loading view until that initialization completes. Exposes handlers that persist
 * login and logout changes to localStorage and update component state, and passes
 * authentication, user, event state, and handlers into the router-backed AnimatedRoutes.
 *
 * @returns {JSX.Element} The app's root JSX element: a loading view while initializing or a BrowserRouter wrapping AnimatedRoutes.
 */
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
      const userData = localStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  // Check if user is admin
  const isAdmin = user?.role === 'admin';

  return (
    <BrowserRouter>
      <AnimatedRoutes
        isAuthenticated={isAuthenticated}
        handleLogin={handleLogin}
        handleLogout={handleLogout}
        user={user}
        setUser={setUser}
        event={event}
        setEvent={setEvent}
        isAdmin={isAdmin}
      />
    </BrowserRouter>
  );
}

export default App;