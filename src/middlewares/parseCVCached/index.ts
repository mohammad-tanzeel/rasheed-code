import { createSuccessResponse } from '@tamm/response/server';
import { Request, Response, NextFunction } from 'express';
import { checkForCache, getCvSsKeyFromReq, getProfileDataFromIO } from 'utils/parseCVHandler';

export default async function cacheParseCVMiddleware(req: Request, res: Response, next: NextFunction) {
  const parsedCVSSKey: string = getCvSsKeyFromReq(req);
  if (parsedCVSSKey) {
    const parsedDataFromIO = await getProfileDataFromIO(req, parsedCVSSKey);
    if (!parsedDataFromIO) {
      req.log.error(`Data for parsedcvsskey is not found: ${parsedCVSSKey}`);
      return createSuccessResponse(res, 200, { message: 'Data for parsedcvsskey is not found', success: false });
    }
    const { data } = parsedDataFromIO;
    const cachedResponse = await checkForCache(req, data);
    if (cachedResponse) {
      return createSuccessResponse(res, 200, { ...cachedResponse });
    }
  }

  return next();
}
