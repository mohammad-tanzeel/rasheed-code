import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';
import config from 'config/environment/service';

export default async function getNominationCount(req: Request, res: Response) {
  try {
    const apiResponse = await uepRequest({
      endpoint: config.uep.v1.nomination.nominationsCount,
      method: 'GET',
      req: req,
    });
    return createSuccessResponse(res, 200, apiResponse);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
