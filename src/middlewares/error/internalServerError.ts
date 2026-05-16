import { Request, Response } from 'express';
import { createErrorResponse } from '@tamm/response/server';

export function internalServerError(err: unknown, req: Request, res: Response) {
  return createErrorResponse(req, res, 500, 'Internal Server Error', err || {});
}
