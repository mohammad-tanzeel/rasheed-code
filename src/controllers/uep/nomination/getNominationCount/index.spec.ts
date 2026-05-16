import getNominationCount from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('getNominationCount Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'GET',
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return success response when uepRequest resolves', async () => {
    const mockUEPResponse = { count: 10, status: 'success' };
    (uepRequest as jest.Mock).mockResolvedValue(mockUEPResponse);

    await getNominationCount(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.nomination.nominationsCount,
      method: 'GET',
      req,
    });

    const responseData = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(responseData).toEqual({
      status: 'success',
      data: mockUEPResponse,
    });
  });

  it('should call handleUEPRequestError on error', async () => {
    const mockError = new Error('Something went wrong');
    (uepRequest as jest.Mock).mockRejectedValue(mockError);

    await getNominationCount(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
  });
});
