import updateJobExperience from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('updateJobExperience controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'PUT',
      body: {
        company: 'TechCorp',
        position: 'Software Engineer',
        years: 3,
      },
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and success data on success', async () => {
    const mockResponse = { success: true };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await updateJobExperience(req, res);

    const data = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: mockResponse,
    });
    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.updateJobExperience,
      method: 'PUT',
      req,
      formData: { ...req.body },
    });
  });

  it('should handle errors correctly when uepRequest fails', async () => {
    const error = new Error('UEP failure');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await updateJobExperience(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
