import { Request, Response, NextFunction } from 'express';
import { createFailResponse } from '@tamm/response/server';
import { getTokenForUser } from 'services/uepTokenService/tokenManager';
import { getCached } from 'utils/cacaheHandler';
import { checkIfTokenIsExpired } from 'utils/uep/helper';
import { validateHeadersMiddleware, uepTokenHeadersMiddleware, validateGatewayHeadersMiddleware } from './';
import AuthSchema from '../schemas/auth';

jest.mock('@tamm/response/server');
jest.mock('services/uepTokenService/tokenManager');
jest.mock('utils/cacaheHandler');
jest.mock('utils/uep/helper');
jest.mock('../schemas/auth');

describe('Auth Middleware', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;
  const mockCreateFailResponse = createFailResponse as jest.MockedFunction<typeof createFailResponse>;
  const mockGetTokenForUser = getTokenForUser as jest.MockedFunction<typeof getTokenForUser>;
  const mockGetCached = getCached as jest.MockedFunction<typeof getCached>;
  const mockCheckIfTokenIsExpired = checkIfTokenIsExpired as jest.MockedFunction<typeof checkIfTokenIsExpired>;

  beforeEach(() => {
    req = {
      headers: {},
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    next = jest.fn();
    jest.clearAllMocks();
  });

  describe('validateHeadersMiddleware', () => {
    it('should call next when headers are valid', async () => {
      (AuthSchema.header.validate as jest.Mock).mockReturnValue({ error: null });

      await validateHeadersMiddleware(req as Request, res as Response, next);

      expect(AuthSchema.header.validate).toHaveBeenCalledWith(req.headers);
      expect(next).toHaveBeenCalled();
      expect(mockCreateFailResponse).not.toHaveBeenCalled();
    });

    it('should return 401 when headers are invalid', async () => {
      const validationError = { details: [{ message: 'Header validation failed' }] };
      (AuthSchema.header.validate as jest.Mock).mockReturnValue({ error: validationError });

      await validateHeadersMiddleware(req as Request, res as Response, next);

      expect(AuthSchema.header.validate).toHaveBeenCalledWith(req.headers);
      expect(mockCreateFailResponse).toHaveBeenCalledWith(
        req,
        res,
        401,
        'Unauthorized: Authorisation headers missing',
        {},
        {},
      );
      expect(next).not.toHaveBeenCalled();
    });

    it('should handle missing headers object', async () => {
      req.headers = undefined;
      (AuthSchema.header.validate as jest.Mock).mockReturnValue({ error: { message: 'Headers missing' } });

      await validateHeadersMiddleware(req as Request, res as Response, next);

      expect(mockCreateFailResponse).toHaveBeenCalledWith(
        req,
        res,
        401,
        'Unauthorized: Authorisation headers missing',
        {},
        {},
      );
    });
  });

  describe('uepTokenHeadersMiddleware', () => {
    it('should return 401 when authorization header is missing', async () => {
      req.headers = {};

      await uepTokenHeadersMiddleware(req as Request, res as Response, next);

      expect(mockCreateFailResponse).toHaveBeenCalledWith(
        req,
        res,
        401,
        'Unauthorized: Authorisation headers missing',
        {},
        {},
      );
      expect(next).not.toHaveBeenCalled();
    });

    it('should get new token when no cached data exists', async () => {
      req.headers = { authorization: 'Bearer token123' };
      mockGetCached.mockResolvedValue(null);
      mockGetTokenForUser.mockResolvedValue('new-osuid-token');

      await uepTokenHeadersMiddleware(req as Request, res as Response, next);

      expect(mockGetCached).toHaveBeenCalledWith(req, 'Bearer token123');
      expect(mockGetTokenForUser).toHaveBeenCalledWith(req, res, 'Bearer token123');
      expect(req.headers['osuid']).toBe('new-osuid-token');
      expect(next).toHaveBeenCalled();
    });

    it('should use cached token when valid', async () => {
      req.headers = { authorization: 'Bearer token123' };
      const futureTime = new Date(Date.now() + 3600000).toISOString(); // 1 hour from now
      const cachedData = {
        data: {
          token: 'cached-osuid-token',
          tokenExpiresAt: futureTime,
        },
      };
      mockGetCached.mockResolvedValue(cachedData);
      mockCheckIfTokenIsExpired.mockReturnValue(false);

      await uepTokenHeadersMiddleware(req as Request, res as Response, next);

      expect(mockGetCached).toHaveBeenCalledWith(req, 'Bearer token123');
      expect(mockCheckIfTokenIsExpired).toHaveBeenCalledWith(cachedData.data.tokenExpiresAt);
      expect(req.headers['osuid']).toBe('cached-osuid-token');
      expect(mockGetTokenForUser).not.toHaveBeenCalled();
      expect(next).toHaveBeenCalled();
    });

    it('should get new token when cached token is expired', async () => {
      req.headers = { authorization: 'Bearer token123' };
      const pastTime = new Date(Date.now() - 3600000).toISOString(); // 1 hour ago
      const cachedData = {
        data: {
          token: 'expired-token',
          tokenExpiresAt: pastTime,
        },
      };
      mockGetCached.mockResolvedValue(cachedData);
      mockCheckIfTokenIsExpired.mockReturnValue(true);
      mockGetTokenForUser.mockResolvedValue('new-osuid-token');

      await uepTokenHeadersMiddleware(req as Request, res as Response, next);

      expect(mockCheckIfTokenIsExpired).toHaveBeenCalledWith(cachedData.data.tokenExpiresAt);
      expect(mockGetTokenForUser).toHaveBeenCalledWith(req, res, 'Bearer token123');
      expect(req.headers['osuid']).toBe('new-osuid-token');
      expect(next).toHaveBeenCalled();
    });

    it('should get new token when cached data has no token', async () => {
      req.headers = { authorization: 'Bearer token123' };
      const cachedData = { data: {} };
      mockGetCached.mockResolvedValue(cachedData);
      mockGetTokenForUser.mockResolvedValue('new-osuid-token');

      await uepTokenHeadersMiddleware(req as Request, res as Response, next);

      expect(mockGetTokenForUser).toHaveBeenCalledWith(req, res, 'Bearer token123');
      expect(req.headers['osuid']).toBe('new-osuid-token');
      expect(next).toHaveBeenCalled();
    });

    it('should handle token generation error', async () => {
      req.headers = { authorization: 'Bearer token123' };
      const error = new Error('Token generation failed');
      mockGetCached.mockResolvedValue(null);
      mockGetTokenForUser.mockRejectedValue(error);

      await uepTokenHeadersMiddleware(req as Request, res as Response, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Token generation failed',
        error: error,
      });
      expect(next).not.toHaveBeenCalled();
    });

    it('should handle cache retrieval error', async () => {
      req.headers = { authorization: 'Bearer token123' };
      mockGetCached.mockRejectedValue(new Error('Cache error'));

      await uepTokenHeadersMiddleware(req as Request, res as Response, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Token generation failed',
        error: expect.any(Error),
      });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('validateGatewayHeadersMiddleware', () => {
    it('should call next when gateway headers are valid', async () => {
      (AuthSchema.gatewayKeyHeader.validate as jest.Mock).mockReturnValue({ error: null });

      await validateGatewayHeadersMiddleware(req as Request, res as Response, next);

      expect(AuthSchema.gatewayKeyHeader.validate).toHaveBeenCalledWith(req.headers);
      expect(next).toHaveBeenCalled();
      expect(mockCreateFailResponse).not.toHaveBeenCalled();
    });

    it('should return 401 when gateway headers are invalid', async () => {
      const validationError = { details: [{ message: 'Gateway header validation failed' }] };
      (AuthSchema.gatewayKeyHeader.validate as jest.Mock).mockReturnValue({ error: validationError });

      await validateGatewayHeadersMiddleware(req as Request, res as Response, next);

      expect(AuthSchema.gatewayKeyHeader.validate).toHaveBeenCalledWith(req.headers);
      expect(mockCreateFailResponse).toHaveBeenCalledWith(req, res, 401, 'Unauthorized: Missing Keys', {}, {});
      expect(next).not.toHaveBeenCalled();
    });

    it('should handle missing gateway keys', async () => {
      req.headers = { 'some-other-header': 'value' };
      (AuthSchema.gatewayKeyHeader.validate as jest.Mock).mockReturnValue({
        error: { message: 'Gateway keys missing' },
      });

      await validateGatewayHeadersMiddleware(req as Request, res as Response, next);

      expect(mockCreateFailResponse).toHaveBeenCalledWith(req, res, 401, 'Unauthorized: Missing Keys', {}, {});
    });
  });
});
