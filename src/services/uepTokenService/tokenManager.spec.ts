import { Request, Response } from 'express';

jest.mock('./index');
jest.mock('utils/cacaheHandler');

describe('tokenManager', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockGetUEPToken: jest.MockedFunction<any>;
  let mockSaveToCache: jest.MockedFunction<any>;
  let getTokenForUser: any;

  beforeEach(() => {
    // Clear the module cache to ensure fresh imports
    jest.resetModules();

    mockRequest = {
      header: jest.fn(),
      log: {
        error: jest.fn(),
        info: jest.fn(),
      },
    } as any;
    mockResponse = {} as Response;

    // Import fresh modules after clearing cache
    const { getUEPToken } = require('./index');
    const { saveToCache } = require('utils/cacaheHandler');
    const tokenManager = require('./tokenManager');

    getTokenForUser = tokenManager.getTokenForUser;
    mockGetUEPToken = getUEPToken as jest.MockedFunction<any>;
    mockSaveToCache = saveToCache as jest.MockedFunction<any>;

    jest.clearAllMocks();
  });

  it('should generate and cache token for new user', async () => {
    const userId = 'test-user-123';
    const mockUepResponse = {
      osuid: 'generated-token-123',
      tokenExpiresAt: '2024-12-31T23:59:59Z',
    };

    mockGetUEPToken.mockResolvedValue({
      response: mockUepResponse,
      accessToken: 'Bearer access-token',
    });
    mockSaveToCache.mockResolvedValue(undefined);

    const result = await getTokenForUser(mockRequest as Request, mockResponse as Response, userId);

    expect(mockGetUEPToken).toHaveBeenCalledWith(mockRequest, mockResponse);
    expect(mockSaveToCache).toHaveBeenCalledWith(mockRequest, userId, {
      token: 'generated-token-123',
      tokenExpiresAt: '2024-12-31T23:59:59Z',
    });
    expect(result).toBe('generated-token-123');
  });

  it('should return same promise for concurrent requests for same user', async () => {
    const userId = 'test-user-456';
    const mockUepResponse = {
      osuid: 'concurrent-token-456',
      tokenExpiresAt: '2024-12-31T23:59:59Z',
    };

    mockGetUEPToken.mockResolvedValue({
      response: mockUepResponse,
      accessToken: 'Bearer access-token',
    });
    mockSaveToCache.mockResolvedValue(undefined);

    // Make two concurrent requests
    const promise1 = getTokenForUser(mockRequest as Request, mockResponse as Response, userId);
    const promise2 = getTokenForUser(mockRequest as Request, mockResponse as Response, userId);

    const [result1, result2] = await Promise.all([promise1, promise2]);

    // Should only call getUEPToken once due to in-flight promise handling
    expect(mockGetUEPToken).toHaveBeenCalledTimes(1);
    expect(result1).toBe('concurrent-token-456');
    expect(result2).toBe('concurrent-token-456');
    expect(result1).toBe(result2);
  });

  it('should handle different users independently', async () => {
    const userId1 = 'user-1';
    const userId2 = 'user-2';

    const mockUepResponse1 = {
      osuid: 'token-for-user-1',
      tokenExpiresAt: '2024-12-31T23:59:59Z',
    };

    const mockUepResponse2 = {
      osuid: 'token-for-user-2',
      tokenExpiresAt: '2024-12-31T23:59:59Z',
    };

    mockGetUEPToken
      .mockResolvedValueOnce({
        response: mockUepResponse1,
        accessToken: 'Bearer access-token-1',
      })
      .mockResolvedValueOnce({
        response: mockUepResponse2,
        accessToken: 'Bearer access-token-2',
      });

    mockSaveToCache.mockResolvedValue(undefined);

    const [result1, result2] = await Promise.all([
      getTokenForUser(mockRequest as Request, mockResponse as Response, userId1),
      getTokenForUser(mockRequest as Request, mockResponse as Response, userId2),
    ]);

    expect(mockGetUEPToken).toHaveBeenCalledTimes(2);
    expect(result1).toBe('token-for-user-1');
    expect(result2).toBe('token-for-user-2');
  });

  it('should handle errors and clean up in-flight promises', async () => {
    const userId = 'error-user';
    const mockError = new Error('Token generation failed');

    mockGetUEPToken.mockRejectedValue(mockError);

    await expect(getTokenForUser(mockRequest as Request, mockResponse as Response, userId)).rejects.toThrow(
      'Token generation failed',
    );

    expect(mockGetUEPToken).toHaveBeenCalledWith(mockRequest, mockResponse);
    expect(mockSaveToCache).not.toHaveBeenCalled();
  });

  it('should handle cache save errors gracefully', async () => {
    const userId = 'cache-error-user';
    const mockUepResponse = {
      osuid: 'token-with-cache-error',
      tokenExpiresAt: '2024-12-31T23:59:59Z',
    };
    const cacheError = new Error('Cache save failed');

    mockGetUEPToken.mockResolvedValue({
      response: mockUepResponse,
      accessToken: 'Bearer access-token',
    });
    mockSaveToCache.mockRejectedValue(cacheError);

    await expect(getTokenForUser(mockRequest as Request, mockResponse as Response, userId)).rejects.toThrow(
      'Cache save failed',
    );

    expect(mockGetUEPToken).toHaveBeenCalledWith(mockRequest, mockResponse);
    expect(mockSaveToCache).toHaveBeenCalledWith(mockRequest, userId, {
      token: 'token-with-cache-error',
      tokenExpiresAt: '2024-12-31T23:59:59Z',
    });
  });
});
