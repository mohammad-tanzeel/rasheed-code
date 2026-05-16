import updatePersonalInfo from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('updatePersonalInfo controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'PUT',
      body: {
        firstName: 'John',
        lastName: 'Doe',
        dateOfBirth: '1990-01-01',
      },
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and success response when uepRequest succeeds', async () => {
    const mockResponse = { success: true };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await updatePersonalInfo(req, res);

    const data = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: mockResponse,
    });

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.updatePersonalInfo,
      method: 'PUT',
      req,
      formData: { ...req.body },
    });
  });

  it('should handle errors when uepRequest fails', async () => {
    const error = new Error('Something went wrong');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await updatePersonalInfo(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
