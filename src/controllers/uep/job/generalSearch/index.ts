import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import { getCached, saveToCache } from 'utils/cacaheHandler';
import payloadToCacheKey from 'utils/payloadToCacheKey';

export default async function getGeneralSearch(req: Request, res: Response) {
  try {
    const params = { ...req.query };
    const cacheKey = payloadToCacheKey(params, 'uep-general-search');

    const cachedData = await getCached(req, cacheKey);
    if (cachedData) {
      return createSuccessResponse(res, 200, cachedData?.data);
    }
    const endpoint = `${config.uep.v1.generalSearch}`;
    const response = await uepRequest({ endpoint, method: 'GET', req, params });
    await saveToCache(req, cacheKey, response);

    return createSuccessResponse(res, 200, response);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
