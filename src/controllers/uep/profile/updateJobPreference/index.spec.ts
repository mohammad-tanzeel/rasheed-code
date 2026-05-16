import updateJobPreference from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('updateJobPreference controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'PUT',
      body: {
        jobType: 'full-time',
        location: 'Dubai',
        industry: 'Tech',
      },
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and success data on success', async () => {
    const mockResponse = { success: true, message: 'Preferences updated' };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await updateJobPreference(req, res);

    const data = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: mockResponse,
    });

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.updateJobPreference,
      method: 'PUT',
      req,
      formData: { ...req.body },
    });
  });

  it('should handle errors correctly when uepRequest fails', async () => {
    const error = new Error('Request failed');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await updateJobPreference(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
