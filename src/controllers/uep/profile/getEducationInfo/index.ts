import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

export default async function getEducationInfo(req: Request, res: Response) {
  try {
    const apiResponse = await uepRequest({ endpoint: config.uep.v1.profile.getEducationInfo, method: 'GET', req });
    return createSuccessResponse(res, 200, apiResponse);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
