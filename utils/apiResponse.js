/**
 * Helper utility to send standardized success JSON responses.
 * 
 * @param {Object} res - Express response object
 * @param {*} data - Response payload (object, array, string, etc.)
 * @param {string} message - User-friendly message
 * @param {number} [statusCode=200] - HTTP status code
 */
export const successResponse = (res, data, message, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

/**
 * Helper utility to send standardized error JSON responses.
 * 
 * @param {Object} res - Express response object
 * @param {string} message - User-friendly error explanation
 * @param {number} [statusCode=500] - HTTP status code
 * @param {*} [errors=null] - Detailed error validation object or array
 */
export const errorResponse = (res, message, statusCode = 500, errors = null) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};

/**
 * Helper utility to send standardized paginated JSON responses.
 * 
 * @param {Object} res - Express response object
 * @param {Array} data - Array of items on the current page
 * @param {number} total - Total count of matching items in database
 * @param {number} page - Current page number
 * @param {number} limit - Number of items per page
 */
export const paginatedResponse = (res, data, total, page, limit) => {
  const parsedPage = parseInt(page, 10) || 1;
  const parsedLimit = parseInt(limit, 10) || 20;
  const totalPages = Math.ceil(total / parsedLimit);

  return res.status(200).json({
    success: true,
    data,
    pagination: {
      total,
      page: parsedPage,
      limit: parsedLimit,
      pages: totalPages,
    },
  });
};
