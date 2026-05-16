import getEntities from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import { RequestMock, ResponseMock } from 'utils/types';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  createErrorResponse: jest.fn(),
  handleUEPRequestError: jest.fn(),
}));

describe('getEntities controller', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'GET',
      headers: {
        OSUID: 'mock-osuid',
      },
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should successfully call uepRequest and return data', async () => {
    const mockResponse = { entities: ['entity1', 'entity2'] };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await getEntities(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getEntities,
      method: 'GET',
      req,
      params: { ...req.body },
    });

    const data = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(data).toEqual(expect.objectContaining({ data: mockResponse }));
  });

  it('should handle errors using handleUEPRequestError', async () => {
    const mockError = new Error('Unexpected error');
    (uepRequest as jest.Mock).mockRejectedValue(mockError);

    await getEntities(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
  });
});
