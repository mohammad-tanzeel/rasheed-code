import getLookupsTypes from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('getLookupsTypes Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({ method: 'GET' });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return success response when uepRequest succeeds', async () => {
    const mockUEPData = { data: ['type1', 'type2'], status: 'success' };
    (uepRequest as jest.Mock).mockResolvedValue(mockUEPData);

    await getLookupsTypes(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getLookupsTyes,
      method: 'GET',
      req,
    });

    const responseData = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(responseData).toEqual({
      status: 'success',
      data: mockUEPData,
    });
  });

  it('should handle errors and call handleUEPRequestError', async () => {
    const error = new Error('Something went wrong');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await getLookupsTypes(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
