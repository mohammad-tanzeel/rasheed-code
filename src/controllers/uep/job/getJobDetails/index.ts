import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

export default async function getDiscoverJobDetails(request: Request, res: Response) {
  try {
    const endpoint = `${config.uep.v1.getJobDetails}/${request.params.jobId}`;
    const response = await uepRequest({ endpoint, method: 'GET', req: request });
    return createSuccessResponse(res, 200, response);
  } catch (err) {
    return handleUEPRequestError(err, request, res);
  }
}
