/**
 * Global error handler — normalizes all errors into standard API error format.
 */
import { Request, Response, NextFunction } from 'express';
import { logger } from '../logger';

export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction) {
  logger.error({
    error: err.message,
    stack: err.stack,
    correlationId: req.correlationId,
    method: req.method,
    url: req.originalUrl,
  }, 'Unhandled error');

  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: process.env.NODE_ENV === 'production'
        ? 'An unexpected error occurred'
        : err.message,
    },
  });
}
