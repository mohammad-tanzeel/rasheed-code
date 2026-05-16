import deleteLanguage from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('deleteLanguage Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return success response when languageId is provided and uepRequest succeeds', async () => {
    req = httpMocks.createRequest({
      method: 'DELETE',
      params: { ssKey: 'lang-123' },
    });

    const mockApiResponse = { message: 'Language deleted successfully', status: 'success' };
    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);

    await deleteLanguage(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: expect.stringContaining('lang-123'),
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

  it('should call handleUEPRequestError if languageId is missing', async () => {
    req = httpMocks.createRequest({
      method: 'DELETE',
      params: {}, // missing ssKey
    });

    await deleteLanguage(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      {
        status: 400,
        message: 'Bad Response: ssKey is required',
      },
      req,
      res,
    );
  });

  it('should call handleUEPRequestError if uepRequest throws an error', async () => {
    req = httpMocks.createRequest({
      method: 'DELETE',
      params: {},
    });

    await deleteLanguage(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      {
        message: 'Bad Response: ssKey is required',
        status: 400,
      },
      req,
      res,
    );
  });
});
