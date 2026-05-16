import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';

export default async function getOffers(request: Request, res: Response) {
  try {
    const formData = { ...request.body };
    if (!formData.page) formData['page'] = 1;
    const response = await uepRequest({
      endpoint: config.uep.v1.getOffers,
      method: 'POST',
      req: request,
      formData,
    });
    return createSuccessResponse(res, 200, response);
  } catch (err) {
    return handleUEPRequestError(err, request, res);
  }
}
