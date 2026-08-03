import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { errorResponse } from '../utils/apiResponse.js';
import { findFallbackUserById, isFallbackAuthMode, serializeFallbackUser } from '../config/authStore.js';

/**
 * Protect middleware
 * Verifies JWT token from Authorization header and attaches the user to the request object.
 * Returns 401 responses for missing, expired, or invalid tokens.
 */
export const protect = async (req, res, next) => {
  let token;

  // Retrieve token from Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return errorResponse(res, 'No token provided, access denied', 401);
  }

  try {
    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (isFallbackAuthMode()) {
      const user = await findFallbackUserById(decoded.id);
      if (!user) {
        return errorResponse(res, 'User belonging to this token no longer exists', 401);
      }

      if (!user.isActive) {
        return errorResponse(res, 'Account is deactivated', 403);
      }

      req.user = serializeFallbackUser(user);
      next();
      return;
    }

    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return errorResponse(res, 'User belonging to this token no longer exists', 401);
    }

    if (!user.isActive) {
      return errorResponse(res, 'Account is deactivated', 403);
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return errorResponse(res, 'Token has expired, please login again', 401);
    }
    return errorResponse(res, 'Token is invalid', 401);
  }
};

export default protect;
