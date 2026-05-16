import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';

export default async function updateLanguage(request: Request, res: Response) {
  try {
    const responseData = await uepRequest({
      endpoint: config.uep.v1.profile.updateLanguage,
      method: 'PUT',
      req: request,
      formData: { ...request.body },
    });
    return createSuccessResponse(res, 200, responseData);
  } catch (err) {
    return handleUEPRequestError(err, request, res);
  }
}
