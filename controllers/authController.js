import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import {
  createFallbackUser,
  findFallbackUserByEmail,
  findFallbackUserById,
  serializeFallbackUser,
  isFallbackAuthMode,
  setFallbackAuthMode,
} from '../config/authStore.js';

/**
 * Helper function to generate JWT token for a user.
 * 
 * @param {string} userId - User model ID
 * @returns {string} Signed JWT token
 */
export const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

/**
 * Register a new User account.
 * Route: POST /api/auth/register
 * Access: Public
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (isFallbackAuthMode()) {
      const user = await createFallbackUser({ name, email, password });
      const token = generateToken(user._id);
      return successResponse(res, { token, user: serializeFallbackUser(user) }, 'User registered successfully', 201);
    }

    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return errorResponse(res, 'Email already exists', 409);
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    const token = generateToken(user._id);
    return successResponse(res, { token, user }, 'User registered successfully', 201);
  } catch (error) {
    if (error?.code === 'EMAIL_EXISTS') {
      return errorResponse(res, 'Email already exists', 409);
    }
    next(error);
  }
};

/**
 * Authenticate User & return JWT token.
 * Route: POST /api/auth/login
 * Access: Public
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (isFallbackAuthMode()) {
      const user = await findFallbackUserByEmail(email);
      if (!user) {
        return errorResponse(res, 'Invalid credentials', 401);
      }

      if (!user.isActive) {
        return errorResponse(res, 'Account is deactivated', 403);
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return errorResponse(res, 'Invalid credentials', 401);
      }

      const token = generateToken(user._id);
      return successResponse(res, { token, user: serializeFallbackUser(user) }, 'Login successful', 200);
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    if (!user.isActive) {
      return errorResponse(res, 'Account is deactivated', 403);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    const token = generateToken(user._id);
    const userResponse = user.toJSON();

    return successResponse(res, { token, user: userResponse }, 'Login successful', 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Get profile of currently logged-in user.
 * Route: GET /api/auth/profile
 * Access: Protected (requires protect middleware)
 */
export const getProfile = async (req, res, next) => {
  try {
    if (isFallbackAuthMode()) {
      const user = await findFallbackUserById(req.user._id);
      return successResponse(res, serializeFallbackUser(user), 'Profile retrieved successfully', 200);
    }

    return successResponse(res, req.user, 'Profile retrieved successfully', 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Update user profile (name or password).
 * Route: PUT /api/auth/profile
 * Access: Protected (requires protect middleware)
 */
export const updateProfile = async (req, res, next) => {
  try {
    const { name, password, oldPassword } = req.body;

    if (isFallbackAuthMode()) {
      if (name) {
        req.user.name = name;
      }

      if (password) {
        if (!oldPassword) {
          return errorResponse(res, 'Old password is required to change password', 400);
        }

        const user = await findFallbackUserById(req.user._id);
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
          return errorResponse(res, 'Incorrect old password', 400);
        }

        req.user.password = await bcrypt.hash(password, 10);
      }

      const updatedUser = await updateFallbackUser(req.user._id, {
        name: req.user.name,
        password: req.user.password,
      });

      return successResponse(res, serializeFallbackUser(updatedUser), 'Profile updated successfully', 200);
    }

    if (name) {
      req.user.name = name;
    }

    if (password) {
      if (!oldPassword) {
        return errorResponse(res, 'Old password is required to change password', 400);
      }

      const user = await User.findById(req.user._id).select('+password');
      const isMatch = await user.comparePassword(oldPassword);
      
      if (!isMatch) {
        return errorResponse(res, 'Incorrect old password', 400);
      }

      req.user.password = password;
    }

    const updatedUser = await req.user.save();

    return successResponse(res, updatedUser, 'Profile updated successfully', 200);
  } catch (error) {
    next(error);
  }
};
