// user.test.ts
import { Request, Response } from 'express';
import user from './';
import { getUEPToken } from 'services/uepTokenService';
import { saveToCache } from 'utils/cacaheHandler';
import { createSuccessResponse } from '@tamm/response';

jest.mock('services/uepTokenService');
jest.mock('utils/cacaheHandler');
jest.mock('@tamm/response');
jest.mock('services/errorHandling');

describe('user handler', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;

  beforeEach(() => {
    req = {}; // You can add mock properties if needed
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    jest.clearAllMocks();
  });

  it('should respond with success and save to cache', async () => {
    const mockAccessToken = 'mock-token';
    const mockOsuid = 'mock-osuid';
    const mockResponse = { osuid: mockOsuid, tokenExpiresAt: '2025-07-25 10:53:27' };

    (getUEPToken as jest.Mock).mockResolvedValue({
      accessToken: mockAccessToken,
      response: mockResponse,
    });

    await user(req as Request, res as Response);

    expect(getUEPToken).toHaveBeenCalledWith(req, res);
    expect(saveToCache).toHaveBeenCalledWith(req, mockAccessToken, {
      token: 'mock-osuid',
      tokenExpiresAt: '2025-07-25 10:53:27',
    });
    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, {});
  });

  it('should handle errors correctly', async () => {
    const mockError = new Error('Something went wrong');
    (getUEPToken as jest.Mock).mockRejectedValue(mockError);

    await user(req as Request, res as Response);

    expect(getUEPToken).toHaveBeenCalledWith(req, res);
    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, { error: mockError, success: false });
  });
});
