import mongoose from 'mongoose';
import ApiError from '../utils/ApiError.js';
import { isProduction } from '../config/env.js';

const handleCastError = () => new ApiError(400, 'Invalid identifier provided');

const handleDuplicateKeyError = (err) => {
  const field = Object.keys(err.keyValue)[0];
  if (field === 'email') {
    return new ApiError(409, 'Unable to create account with these credentials');
  }
  return new ApiError(409, `${field} already exists`);
};

const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map((e) => ({
    field: e.path,
    message: e.message,
  }));
  return new ApiError(400, 'Validation failed', errors);
};

const handleJWTError = () => new ApiError(401, 'Invalid token');

const handleJWTExpiredError = () => new ApiError(401, 'Token expired');

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, _req, res, _next) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    if (error.name === 'CastError') {
      error = isProduction ? handleCastError() : new ApiError(400, `Invalid ${err.path}: ${err.value}`);
    } else if (error.code === 11000) {
      error = handleDuplicateKeyError(error);
    } else if (error.name === 'ValidationError' && error instanceof mongoose.Error.ValidationError) {
      error = handleValidationError(error);
    } else if (error.name === 'JsonWebTokenError') {
      error = handleJWTError();
    } else if (error.name === 'TokenExpiredError') {
      error = handleJWTExpiredError();
    } else {
      error = new ApiError(500, 'Internal server error');
    }
  }

  const response = {
    success: false,
    message: error.message,
  };

  if (error.errors?.length) {
    response.errors = error.errors;
  }

  if (!isProduction && error.statusCode === 500) {
    response.stack = err.stack;
  }

  res.status(error.statusCode || 500).json(response);
};

export const notFound = (_req, _res, next) => {
  next(new ApiError(404, 'Route not found'));
};

export default { errorHandler, notFound };
