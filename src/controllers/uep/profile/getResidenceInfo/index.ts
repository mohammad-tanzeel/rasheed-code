import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';

export default async function getResidenceInfo(req: Request, res: Response) {
  try {
    const apiResponse = await uepRequest({ endpoint: config.uep.v1.profile.getResidenceInfo, method: 'GET', req });
    return createSuccessResponse(res, 200, apiResponse);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
