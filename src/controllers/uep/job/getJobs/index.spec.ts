import getDiscoverJobDetails from './index';
import httpMocks from 'node-mocks-http';
import { RequestMock, ResponseMock } from 'utils/types';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  createErrorResponse: jest.fn(),
  handleUEPRequestError: jest.fn(),
}));

describe('getDiscoverJobDetails controller', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'POST',
      body: {
        keyword: 'engineer',
      },
      headers: {
        OSUID: 'mock-osuid',
      },
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should default pageNumber to 1 if not provided and call uepRequest', async () => {
    const mockResponse = { jobs: ['job1', 'job2'] };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await getDiscoverJobDetails(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getJobs,
      method: 'POST',
      req,
      formData: {
        keyword: 'engineer',
        pageNumber: 1,
      },
    });

    const data = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(data).toEqual(expect.objectContaining({ data: mockResponse }));
  });

  it('should use provided pageNumber if present', async () => {
    req.body.pageNumber = 3;
    const mockResponse = { jobs: ['job3', 'job4'] };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await getDiscoverJobDetails(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getJobs,
      method: 'POST',
      req,
      formData: {
        keyword: 'engineer',
        pageNumber: 3,
      },
    });

    const data = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(data).toEqual(expect.objectContaining({ data: mockResponse }));
  });

  it('should handle errors with handleUEPRequestError', async () => {
    const mockError = new Error('Unexpected error');
    (uepRequest as jest.Mock).mockRejectedValue(mockError);

    await getDiscoverJobDetails(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
  });
});
