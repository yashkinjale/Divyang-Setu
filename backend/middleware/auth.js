const jwt = require('jsonwebtoken');
const { AppError } = require('../utils/errorHandler');
const { getJwtSecret } = require('../utils/jwtSecret');

// Verifies the Bearer token and attaches its payload to req.user.
const auth = (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new AppError('No authentication token provided', 401));
    }

    const token = authHeader.slice('Bearer '.length).trim();
    if (!token) {
      return next(new AppError('Invalid token format', 401));
    }

    const verified = jwt.verify(token, getJwtSecret());
    const userId = verified && (verified.id || verified.userId || verified._id);
    if (!userId) {
      return next(new AppError('Invalid token payload', 401));
    }

    req.user = verified;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return next(new AppError('Session expired, please log in again', 401));
    }
    return next(new AppError('Invalid or missing authentication token', 401));
  }
};

module.exports = auth;
