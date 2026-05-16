import getAdditionalInformation from './'; // Adjust if necessary
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import httpMocks from 'node-mocks-http';
import { RequestMock, ResponseMock } from 'utils/types';

jest.mock('@tamm/response', () => ({
  createSuccessResponse: jest.fn(),
}));

jest.mock('services/uepRequest');
jest.mock('services/errorHandling');

describe('getAdditionalInformation', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'GET',
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should call createSuccessResponse with the response from uepRequest', async () => {
    const mockResponse = { data: 'mock additional info' };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await getAdditionalInformation(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.getAdditionalInformation,
      method: 'GET',
      req,
    });
    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, mockResponse);
  });

  it('should handle errors by calling handleUEPRequestError', async () => {
    const mockError = new Error('UEP error');
    (uepRequest as jest.Mock).mockRejectedValue(mockError);

    await getAdditionalInformation(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
  });
});
