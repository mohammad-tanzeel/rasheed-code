import getJobExperience from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('getJobExperience Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({ method: 'GET' });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and job experience data when uepRequest succeeds', async () => {
    const mockApiResponse = [
      {
        id: '1',
        title: 'Software Engineer',
        company: 'ABC Corp',
        duration: '2 years',
      },
    ];

    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);

    await getJobExperience(req, res);

    const data = res._getJSONData();

    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: mockApiResponse,
    });
    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.getJobExperience,
      method: 'GET',
      req,
    });
  });

  it('should handle errors by calling handleUEPRequestError', async () => {
    const error = new Error('Something went wrong');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await getJobExperience(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
