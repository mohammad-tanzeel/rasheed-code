/* eslint-disable no-use-before-define */
import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';
import config from 'config/environment/service';
import { saveProfileDataToIO, getCvSsKeyFromReq } from 'utils/parseCVHandler';
import { transformToFEFormat } from 'utils/parseCVHandler/transformToFEFormat';

export default async function getParsedCVResult(req: Request, res: Response) {
  try {
    const cvSSKey: string = getCvSsKeyFromReq(req);
    if (!cvSSKey) {
      return handleUEPRequestError(
        {
          status: 400,
          message: 'Bad Request: cvSSKey is required',
        },
        req,
        res,
      );
    }

    const endpoint = `${config.uep.v1.profile.getParsedCVResult}/${cvSSKey}`;
    const apiResponse = await uepRequest({
      endpoint,
      method: 'GET',
      req,
    });

    if (apiResponse?.isParsingCompleted) {
      await saveProfileDataToIO(req, transformToFEFormat(apiResponse));
    }

    return createSuccessResponse(res, 200, apiResponse);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
