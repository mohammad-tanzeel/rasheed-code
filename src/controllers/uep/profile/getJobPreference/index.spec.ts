import getJobPreference from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('getJobPreference Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({ method: 'GET' });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and job preference data when uepRequest succeeds', async () => {
    const mockApiResponse = {
      preferredIndustries: ['Tech', 'Healthcare'],
      desiredSalary: '100000',
      jobType: 'Full-time',
    };

    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);

    await getJobPreference(req, res);

    const data = res._getJSONData();

    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: mockApiResponse,
    });
    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.getJobPreference,
      method: 'GET',
      req,
    });
  });

  it('should handle errors by calling handleUEPRequestError', async () => {
    const error = new Error('UEP Service Down');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await getJobPreference(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
