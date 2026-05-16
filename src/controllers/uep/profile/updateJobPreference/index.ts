import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

export default async function updateJobPreference(req: Request, res: Response) {
  try {
    const responseData = await uepRequest({
      endpoint: config.uep.v1.profile.updateJobPreference,
      method: 'PUT',
      req,
      formData: { ...req.body },
    });
    return createSuccessResponse(res, 200, responseData);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
