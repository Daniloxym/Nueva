import type { Response, Request, NextFunction } from 'express';
import { ZodError } from 'zod';
import NotFoundError from '../errors/NotFoundError.ts';

export const errorMiddleware = (err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: 'Validation error',
      errors: err.issues
    });
  }

  if (err instanceof NotFoundError) {
    return res.status(err.statusCode).json({
      message: err.message
    });
  }

  res.status(500).json({
    message: 'Internal server error'
  });
};
