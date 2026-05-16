import { createErrorResponse } from '@tamm/response/server';
import { Request, Response } from 'express';
import * as expressValidation from 'express-validation';
import CreateCustomError from 'mocks/customError';

export const handleUEPRequestError = async (err: unknown, req: Request, res: Response) => {
  if (err instanceof expressValidation.ValidationError || err instanceof CreateCustomError) {
    return createErrorResponse(req, res, +err.status, err.message, err || {});
  }
  return createErrorResponse(req, res, 500, 'Internal server error', err || {});
};
