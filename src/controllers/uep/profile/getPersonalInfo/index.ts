import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

export default async function getPersonalInfo(request: Request, res: Response) {
  try {
    const responseData = await uepRequest({
      endpoint: config.uep.v1.profile.getPersonalInfo,
      method: 'GET',
      req: request,
    });
    return createSuccessResponse(res, 200, responseData);
  } catch (err) {
    return handleUEPRequestError(err, request, res);
  }
}
