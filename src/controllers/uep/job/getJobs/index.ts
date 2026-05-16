import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';

export default async function getDiscoverJobDetails(request: Request, res: Response) {
  try {
    const payload = { ...request.body };
    if (!payload.pageNumber) payload.pageNumber = 1;
    const response = await uepRequest({
      endpoint: config.uep.v1.getJobs,
      method: 'POST',
      req: request,
      formData: { ...payload },
    });
    return createSuccessResponse(res, 200, response);
  } catch (err) {
    return handleUEPRequestError(err, request, res);
  }
}
