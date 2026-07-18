import { errorResponse } from '../utils/apiResponse.js';

/**
 * Global Error Handler middleware for Express
 * Intercepts errors and returns standard JSON responses based on error type.
 * Under development mode, sends stack traces for debugging.
 */
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.stack = err.stack;

  // Log full error stack to console in development
  if (process.env.NODE_ENV === 'development') {
    console.error(err);
  }

  // 1. Mongoose Bad ObjectId (CastError)
  if (err.name === 'CastError') {
    const message = `Resource not found`;
    return errorResponse(res, message, 404);
  }

  // 2. Mongoose Duplicate Key Error (e.g. Email duplicate)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const message = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`;
    return errorResponse(res, message, 409);
  }

  // 3. Mongoose Validation Error (Field-by-field messages)
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).reduce((acc, currentVal) => {
      acc[currentVal.path] = currentVal.message;
      return acc;
    }, {});
    return errorResponse(res, 'Validation failed', 400, messages);
  }

  // 4. JWT JsonWebTokenError (Invalid token)
  if (err.name === 'JsonWebTokenError') {
    return errorResponse(res, 'Token is invalid', 401);
  }

  // 5. JWT TokenExpiredError (Expired token)
  if (err.name === 'TokenExpiredError') {
    return errorResponse(res, 'Token has expired, please login again', 401);
  }

  // Default: Internal Server Error (500)
  const isDev = process.env.NODE_ENV === 'development';
  return errorResponse(
    res,
    error.message || 'Server error',
    error.statusCode || 500,
    isDev ? { stack: error.stack } : null
  );
};

export default errorHandler;
