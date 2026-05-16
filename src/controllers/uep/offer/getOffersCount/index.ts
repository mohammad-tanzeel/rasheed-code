import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';

export default async function getOfferCount(request: Request, res: Response) {
  try {
    const response = await uepRequest({
      endpoint: config.uep.v1.getOfferCount,
      method: 'GET',
      req: request,
    });
    return createSuccessResponse(res, 200, response);
  } catch (err) {
    return handleUEPRequestError(err, request, res);
  }
}
