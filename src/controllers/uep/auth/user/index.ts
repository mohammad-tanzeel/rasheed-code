import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import { saveToCache } from 'utils/cacaheHandler';
import { getUEPToken } from 'services/uepTokenService';

export default async function user(req: Request, res: Response) {
  try {
    const apiResponse = await getUEPToken(req, res);
    const { accessToken, response } = apiResponse;
    await saveToCache(req, accessToken, { token: response.osuid, tokenExpiresAt: response.tokenExpiresAt });
    return createSuccessResponse(res, 200, {});
  } catch (err) {
    return createSuccessResponse(res, 200, { error: err, success: false });
  }
}
