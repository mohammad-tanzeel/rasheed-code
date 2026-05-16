import updateJobExperienceOverview from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('updateJobExperienceOverview controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'PUT',
      body: {
        summary: 'Experienced backend engineer with focus on Node.js and microservices',
      },
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and success data on success', async () => {
    const mockResponse = { success: true };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await updateJobExperienceOverview(req, res);

    const data = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: mockResponse,
    });
    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.updateJobExperienceOverview,
      method: 'PUT',
      req,
      formData: { ...req.body },
    });
  });

  it('should handle errors correctly when uepRequest fails', async () => {
    const error = new Error('UEP API Error');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await updateJobExperienceOverview(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
