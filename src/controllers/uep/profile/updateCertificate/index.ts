import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

export default async function updateCertificate(req: Request, res: Response) {
  const formData = { ...req.body };
  try {
    const apiResponse = await uepRequest({
      endpoint: config.uep.v1.profile.updateCertificate,
      method: 'PUT',
      req,
      formData: formData,
    });
    return createSuccessResponse(res, 200, apiResponse);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
