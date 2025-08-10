// middleware/errorHandler.ts
import { AppError } from '../utils/appError.js';

export const globalErrorHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  console.error(err); // for debugging
  res.status(500).json({ message: "Something went wrong. Please try again." });
};
