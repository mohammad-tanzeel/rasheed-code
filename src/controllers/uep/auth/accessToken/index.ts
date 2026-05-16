import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { getUserInfoWithValidation } from 'services/authService';
import { getLoggedInUserUuid } from 'utils/session';
import { handleUEPRequestError } from 'services/errorHandling';
import { saveToCache } from 'utils/cacaheHandler';

export default async function accessToken(req: Request, res: Response) {
  const accessToken = req.header('Authorization');
  const thirdPartyToken = req.header('Auth-Third-Party-Token');
  if (!accessToken || !thirdPartyToken) {
    return handleUEPRequestError(
      {
        status: 401,
        message: 'Access denied. No token provided',
      },
      req,
      res,
    );
  }
  try {
    const session = await getUserInfoWithValidation(req);
    const uuid = getLoggedInUserUuid(session);
    if (!uuid) {
      return handleUEPRequestError(
        {
          status: 401,
          message: 'Access denied. Invalid Token',
        },
        req,
        res,
      );
    }

    const response = await uepRequest({ endpoint: config.uep.v1.accessToken, method: 'GET', req, headers: { uuid } });
    const { osuid, tokenExpiresAt } = response.data || {};
    await saveToCache(req, accessToken, { token: osuid, tokenExpiresAt });
    return createSuccessResponse(res, 200, {});
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
