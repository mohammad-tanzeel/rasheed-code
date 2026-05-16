import deleteJobExperience from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('deleteJobExperience Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return success response when id is provided and uepRequest succeeds', async () => {
    req = httpMocks.createRequest({
      method: 'DELETE',
      params: { ssKey: 'exp-123' },
    });

    const mockApiResponse = { message: 'Experience deleted successfully', status: 'success' };
    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);

    await deleteJobExperience(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: expect.stringContaining('exp-123'),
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

  it('should call handleUEPRequestError if ssKey is missing', async () => {
    req = httpMocks.createRequest({
      method: 'DELETE',
      params: {}, // missing ssKey
    });

    await deleteJobExperience(req, res);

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
      params: { ssKey: 'exp-999' },
    });

    const error = new Error('Something went wrong');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await deleteJobExperience(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
