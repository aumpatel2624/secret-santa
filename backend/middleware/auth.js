const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        error: { message: 'No token provided', code: 'NO_TOKEN' }
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    req.username = decoded.username;
    req.role = decoded.role;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: { message: 'Session expired', code: 'TOKEN_EXPIRED' }
      });
    }
    return res.status(401).json({
      success: false,
      error: { message: 'Invalid token', code: 'INVALID_TOKEN' }
    });
  }
};

// Middleware to verify admin role
const requireAdmin = async (req, res, next) => {
  try {
    if (req.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: { message: 'Access denied. Admin privileges required.', code: 'FORBIDDEN' }
      });
    }

    // Additional verification: Check user still exists and has admin role in database
    const user = await User.findById(req.userId);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: { message: 'Access denied. Admin privileges required.', code: 'FORBIDDEN' }
      });
    }

    next();
  } catch (error) {
    res.status(403).json({
      success: false,
      error: { message: 'Authorization failed', code: 'FORBIDDEN' }
    });
  }
};

module.exports = { authenticate, requireAdmin };
