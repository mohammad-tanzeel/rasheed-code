import { Request, Response } from 'express';
import { handleUEPRequestError } from 'services/errorHandling';
import { getCvSsKeyFromReq, saveProfileDataToIO } from 'utils/parseCVHandler';
import { createSuccessResponse } from '@tamm/response';

export default async function discardParsedCVResult(req: Request, res: Response) {
  try {
    const cvSsKey = getCvSsKeyFromReq(req);
    if (cvSsKey) {
      saveProfileDataToIO(req, {});
    }
    return createSuccessResponse(res, 200, {});
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
