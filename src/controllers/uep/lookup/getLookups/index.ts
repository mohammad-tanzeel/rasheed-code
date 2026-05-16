import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import { LookUpType, LOOKUP_TYPES } from 'constants/uep/lookups';
import { getCached, saveToCache } from 'utils/cacaheHandler';
import payloadToCacheKey from 'utils/payloadToCacheKey';

export default async function getLookups(request: Request, res: Response) {
  try {
    const payload = { ...request.body };
    const cacheKey = payloadToCacheKey(payload, 'uep-lookup');

    const cachedData = await getCached(request, cacheKey);
    if (cachedData) {
      return createSuccessResponse(res, 200, cachedData?.data);
    }
    payload.lookupType = LOOKUP_TYPES[payload.lookupType as LookUpType];
    if (!payload.pageNumber) payload.pageNumber = 1;
    const responseData = await uepRequest({
      endpoint: config.uep.v1.getLookups,
      method: 'POST',
      req: request,
      formData: { ...payload },
    });
    await saveToCache(request, cacheKey, responseData);
    return createSuccessResponse(res, 200, responseData);
  } catch (err) {
    return handleUEPRequestError(err, request, res);
  }
}
