import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';

export default async function updateJobExperienceOverview(req: Request, res: Response) {
  try {
    const responseData = await uepRequest({
      endpoint: config.uep.v1.profile.updateJobExperienceOverview,
      method: 'PUT',
      req,
      formData: { ...req.body },
    });
    return createSuccessResponse(res, 200, responseData);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
