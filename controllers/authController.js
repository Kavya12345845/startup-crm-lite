import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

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

    // Check if user already exists
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return errorResponse(res, 'Email already exists', 409);
    }

    // Create new User document
    const user = await User.create({
      name,
      email,
      password,
    });

    // Generate JWT token
    const token = generateToken(user.id);

    // Return token and user (without password)
    return successResponse(res, { token, user }, 'User registered successfully', 201);
  } catch (error) {
  console.error(error);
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

    // Rate Limiting Note: In a production environment, express-rate-limit should be registered
    // before this endpoint to protect against brute force attacks.

    // Find user by email and explicitly select the password field
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    // Verify account is active
    if (!user.isActive) {
      return errorResponse(res, 'Account is deactivated', 403);
    }

    // Compare entered password with hashed password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    // Generate JWT token
    const token = generateToken(user._id);

    // Remove password from returned user object (toJSON handles this automatically, but doing it explicitly)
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
    // req.user is attached by protect middleware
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

    // Update name if provided
    if (name) {
      req.user.name = name;
    }

    // If new password is provided, validate the old one first
    if (password) {
      if (!oldPassword) {
        return errorResponse(res, 'Old password is required to change password', 400);
      }

      // Fetch user with password field since req.user has password excluded
      const user = await User.findById(req.user._id).select('+password');
      const isMatch = await user.comparePassword(oldPassword);
      
      if (!isMatch) {
        return errorResponse(res, 'Incorrect old password', 400);
      }

      // Set new password (pre-save hook hashes this on save)
      req.user.password = password;
    }

    // Save user changes (triggers pre-save hooks)
    const updatedUser = await req.user.save();

    return successResponse(res, updatedUser, 'Profile updated successfully', 200);
  } catch (error) {
    next(error);
  }
};
