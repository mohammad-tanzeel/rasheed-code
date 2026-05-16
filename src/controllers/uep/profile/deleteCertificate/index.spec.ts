import deleteCertificate from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('deleteCertificate Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return success response when id is valid and uepRequest succeeds', async () => {
    req = httpMocks.createRequest({
      method: 'DELETE',
      params: { ssKey: 'cert-123' },
    });

    const mockApiResponse = { message: 'Certificate deleted', status: 'success' };
    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);

    await deleteCertificate(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: expect.stringContaining('cert-123'),
      method: 'DELETE',
      req,
    });

    const responseData = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(responseData).toEqual({
      status: 'success',
      data: mockApiResponse,
    });
  });

  it('should call handleUEPRequestError if id is missing', async () => {
    req = httpMocks.createRequest({
      method: 'DELETE',
      params: {},
    });

    await deleteCertificate(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      {
        status: 400,
        message: 'Bad Response: ssKey is required',
      },
      req,
      res,
    );
  });

  it('should call handleUEPRequestError if uepRequest throws error', async () => {
    req = httpMocks.createRequest({
      method: 'DELETE',
      params: { ssKey: 'cert-123' },
    });

    const mockError = new Error('UEP delete failed');
    (uepRequest as jest.Mock).mockRejectedValue(mockError);

    await deleteCertificate(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
  });
});
