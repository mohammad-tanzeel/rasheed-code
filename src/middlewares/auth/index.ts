import { createFailResponse } from '@tamm/response/server';
import { Request, Response, NextFunction } from 'express';
import { getTokenForUser } from 'services/uepTokenService/tokenManager';
import { getCached } from 'utils/cacaheHandler';
import { checkIfTokenIsExpired } from 'utils/uep/helper';
import AuthSchema from '../schemas/auth';

// Inject token into request headers.
export async function validateHeadersMiddleware(req: Request, res: Response, next: NextFunction) {
  // Validate headers
  const { error: headerError } = AuthSchema.header.validate(req.headers);
  if (headerError) {
    return createFailResponse(req, res, 401, 'Unauthorized: Authorisation headers missing', {}, {});
  }

  next();
}
export async function uepTokenHeadersMiddleware(req: Request, res: Response, next: NextFunction) {
  // Validate headers
  if (!req?.headers?.authorization) {
    return createFailResponse(req, res, 401, 'Unauthorized: Authorisation headers missing', {}, {});
  }
  try {
    const cachedData = await getCached(req, req.headers.authorization);
    if (!cachedData) {
      const token = await getTokenForUser(req, res, req?.headers?.authorization);
      req.headers['osuid'] = token;
    } else {
      const { token, tokenExpiresAt } = cachedData.data || {};
      if (!token || checkIfTokenIsExpired(tokenExpiresAt)) {
        const token = await getTokenForUser(req, res, req?.headers?.authorization);
        req.headers['osuid'] = token;
      } else {
        req.headers['osuid'] = token;
      }
    }
    next();
  } catch (err) {
    res.status(500).json({ message: 'Token generation failed', error: err });
  }
}
export async function validateGatewayHeadersMiddleware(req: Request, res: Response, next: NextFunction) {
  // Validate headers
  const { error: headerError } = AuthSchema.gatewayKeyHeader.validate(req.headers);
  if (headerError) {
    return createFailResponse(req, res, 401, 'Unauthorized: Missing Keys', {}, {});
  }

  next();
}
