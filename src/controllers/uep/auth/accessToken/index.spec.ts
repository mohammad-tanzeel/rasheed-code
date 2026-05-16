import accessToken from './'; // Update path as needed
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { getUserInfoWithValidation } from 'services/authService';
import { getLoggedInUserUuid } from 'utils/session';
import { handleUEPRequestError } from 'services/errorHandling';
import httpMocks from 'node-mocks-http';
import { saveToCache } from 'utils/cacaheHandler';
import { RequestMock, ResponseMock } from 'utils/types';

jest.mock('@tamm/response', () => ({
  createSuccessResponse: jest.fn(),
}));
jest.mock('services/uepRequest');
jest.mock('services/authService');
jest.mock('utils/session');
jest.mock('services/errorHandling');
jest.mock('utils/cacaheHandler');

describe('accessToken', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'GET',
      headers: {
        Authorization: 'Bearer mockAccessToken',
        'Auth-Third-Party-Token': 'mockThirdPartyToken',
      },
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and success response with valid tokens and uuid', async () => {
    const mockSession = { user: 'mockUser' };
    const mockUUID = 'mock-uuid';
    const mockUEPResponse = { data: { token: 'access-token' } };
    const mockSaveCacheResponse = { success: true };

    (getUserInfoWithValidation as jest.Mock).mockResolvedValue(mockSession);
    (getLoggedInUserUuid as jest.Mock).mockReturnValue(mockUUID);
    (uepRequest as jest.Mock).mockResolvedValue(mockUEPResponse);
    (saveToCache as jest.Mock).mockResolvedValue(mockSaveCacheResponse);

    await accessToken(req, res);

    expect(getUserInfoWithValidation).toHaveBeenCalledWith(req);
    expect(getLoggedInUserUuid).toHaveBeenCalledWith(mockSession);
    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.accessToken,
      method: 'GET',
      req,
      headers: { uuid: mockUUID },
    });
    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, {});
  });

  it('should handle missing tokens', async () => {
    req = httpMocks.createRequest({ headers: {} });
    await accessToken(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      {
        status: 401,
        message: 'Access denied. No token provided',
      },
      req,
      res,
    );
  });

  it('should handle invalid uuid', async () => {
    const mockSession = { user: 'mockUser' };
    (getUserInfoWithValidation as jest.Mock).mockResolvedValue(mockSession);
    (getLoggedInUserUuid as jest.Mock).mockReturnValue(null);

    await accessToken(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      {
        status: 401,
        message: 'Access denied. Invalid Token',
      },
      req,
      res,
    );
  });

  it('should handle unexpected errors', async () => {
    const mockError = new Error('Something went wrong');
    (getUserInfoWithValidation as jest.Mock).mockRejectedValue(mockError);

    await accessToken(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
  });
});
