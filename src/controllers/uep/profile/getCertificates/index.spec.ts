import getCertificates from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('getCertificates Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'GET',
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and success response when uepRequest succeeds', async () => {
    const mockApiResponse = {
      status: 'success',
      data: [{ name: 'Cert A' }, { name: 'Cert B' }],
    };
    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);

    await getCertificates(req, res);

    const responseData = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(responseData).toEqual({
      status: 'success',
      data: mockApiResponse,
    });
    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.getCertificates,
      method: 'GET',
      req,
    });
  });

  it('should call handleUEPRequestError if uepRequest throws an error', async () => {
    const mockError = new Error('UEP error');
    (uepRequest as jest.Mock).mockRejectedValue(mockError);

    await getCertificates(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
  });
});
