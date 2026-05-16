import updateLanguage from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('updateLanguage controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'PUT',
      body: {
        language: 'English',
        proficiency: 'Fluent',
      },
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and success data when uepRequest resolves', async () => {
    const mockResponse = { success: true, message: 'Language updated' };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await updateLanguage(req, res);

    const data = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: mockResponse,
    });

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.updateLanguage,
      method: 'PUT',
      req,
      formData: { ...req.body },
    });
  });

  it('should handle errors when uepRequest throws', async () => {
    const error = new Error('UEP Error');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await updateLanguage(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
