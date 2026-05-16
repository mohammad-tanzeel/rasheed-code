import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

export default async function updateResidenceInfo(req: Request, res: Response) {
  try {
    const payload = { ...req.body };
    const apiResponse = await uepRequest({
      endpoint: config.uep.v1.profile.updateResidenceInfo,
      method: 'PUT',
      req,
      formData: { ...payload },
    });
    return createSuccessResponse(res, 200, apiResponse);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
