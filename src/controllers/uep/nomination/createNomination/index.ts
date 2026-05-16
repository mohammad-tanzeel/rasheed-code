import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';
import config from 'config/environment/service';
import adlUpsert from 'services/adlService/upsert';
import { GSP_CODE } from 'constants/uep';
// import { getNominationStatus } from 'utils/uep/helper';

export default async function createNominations(req: Request, res: Response) {
  try {
    const apiResponse = await uepRequest({
      endpoint: config.uep.v1.nomination.createNomination,
      method: 'POST',
      req: req,
    });

    const adlockerRespone = await adlUpsert(req, {
      refKey: apiResponse?.vacancyCode + '-' + apiResponse?.nomination.nominationId, // ToDo: Replace with key from response
      gspCode: GSP_CODE.DGE_0001,
      applicationStatus: apiResponse?.nominationStatus,
      metadata: { ...apiResponse },
    });

    apiResponse['tammAdlocker'] = adlockerRespone;
    return createSuccessResponse(res, 200, apiResponse);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
