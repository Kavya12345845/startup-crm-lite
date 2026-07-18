import { validationResult } from 'express-validator';

/**
 * Validation runner middleware. Runs a list of express-validator checks.
 * If validation fails, returns a 400 Bad Request with a detailed list of error messages.
 * 
 * @param {Array} validations - Array of express-validator validation rules
 * @returns {Function} Express middleware function
 */
const validate = (validations) => {
  return async (req, res, next) => {
    // Run all validations
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    // Map errors to consistent format: { field, message }
    const formattedErrors = errors.array().map(err => ({
      field: err.path || err.param,
      message: err.msg,
    }));

    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: formattedErrors,
    });
  };
};

export default validate;
export { validate };
