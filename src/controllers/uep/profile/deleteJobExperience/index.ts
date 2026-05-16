import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

export default async function deleteJobExperience(req: Request, res: Response) {
  try {
    const { ssKey } = req.params;

    if (!ssKey) {
      return handleUEPRequestError(
        {
          status: 400,
          message: 'Bad Response: ssKey is required',
        },
        req,
        res,
      );
    }

    const endpoint = `${config.uep.v1.profile.deleteJobExperience}/${ssKey}`;
    const apiResponse = await uepRequest({
      endpoint,
      method: 'DELETE',
      req,
    });
    return createSuccessResponse(res, 200, apiResponse);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
