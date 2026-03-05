import ApiError from '../utils/ApiError.js';

export const errorHandler = (err, req, res, next) => {
    let error = err;

    // Check if error is an instance of ApiError
    if (!(error instanceof ApiError)) {
        // Check if error is a duplicate entry error
        if (error.code === 'ER_DUP_ENTRY') {
            const matchKey = error.sqlMessage ? error.sqlMessage.match(/key '([^']+)'/) : null;
            const matchValue = error.sqlMessage ? error.sqlMessage.match(/Duplicate entry '([^']+)'/) : null;
            const field = matchKey ? matchKey[1].split('.').pop() : 'field';
            const value = matchValue ? matchValue[1] : '';
            error = new ApiError(409, `Product ${field} '${value}' already exists`, false, err.stack);
        } else {
            const statusCode = error.statusCode || 500;
            const message = error.message || 'Internal Server Error';
            error = new ApiError(statusCode, message, false, err.stack);
        }
    }

    // If production environment, send only error message
    // If development environment, send error message and stack trace
    const response = {
        success: false,
        message: error.message,
        ...(process.env.NODE_ENV !== 'production' && { stack: error.stack }),
    };

    res.status(error.statusCode).json(response);
};

// Handle 404 Not Found errors
export const notFoundHandler = (req, res, next) => {
    next(new ApiError(404, `Not found - ${req.originalUrl}`));
};
