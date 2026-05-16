import getEducationInfo from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('getEducationInfo Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({ method: 'GET' });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and success response when uepRequest succeeds', async () => {
    const mockApiResponse = [
      {
        educationSSKey: 'edu123',
        institution: 'XYZ University',
        year: 2020,
      },
    ];

    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);

    await getEducationInfo(req, res);

    const data = res._getJSONData();

    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: mockApiResponse,
    });
    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.getEducationInfo,
      method: 'GET',
      req,
    });
  });

  it('should handle errors by calling handleUEPRequestError', async () => {
    const error = new Error('Something went wrong');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await getEducationInfo(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
