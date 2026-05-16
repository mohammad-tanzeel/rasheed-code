import deleteEducationInfo from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('deleteEducationInfo Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return success response when educationSSKey is valid and uepRequest succeeds', async () => {
    req = httpMocks.createRequest({
      method: 'DELETE',
      params: { ssKey: 'edu-456' },
    });

    const mockApiResponse = { message: 'Education deleted', status: 'success' };
    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);

    await deleteEducationInfo(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: expect.stringContaining('edu-456'),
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

  it('should call handleUEPRequestError if educationSSKey is missing', async () => {
    req = httpMocks.createRequest({
      method: 'DELETE',
      params: {}, // Missing key
    });

    await deleteEducationInfo(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      {
        status: 400,
        message: 'Bad Response: ssKey is required',
      },
      req,
      res,
    );
  });

  it('should call handleUEPRequestError on exception from uepRequest', async () => {
    req = httpMocks.createRequest({
      method: 'DELETE',
      params: { ssKey: 'edu-789' },
    });

    const error = new Error('Request failed');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await deleteEducationInfo(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
