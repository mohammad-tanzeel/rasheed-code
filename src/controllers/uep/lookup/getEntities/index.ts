import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

export default async function getEntities(request: Request, response: Response) {
  try {
    const responseData = await uepRequest({
      endpoint: config.uep.v1.getEntities,
      method: 'GET',
      req: request,
      params: { ...request.body },
    });
    return createSuccessResponse(response, 200, responseData);
  } catch (err) {
    return handleUEPRequestError(err, request, response);
  }
}
