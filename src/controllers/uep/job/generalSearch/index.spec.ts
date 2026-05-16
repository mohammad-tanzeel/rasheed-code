import getGeneralSearch from './index';
import httpMocks from 'node-mocks-http';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';
import { getCached, saveToCache } from 'utils/cacaheHandler';
import payloadToCacheKey from 'utils/payloadToCacheKey';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling');
jest.mock('utils/cacaheHandler');
jest.mock('utils/payloadToCacheKey');

describe('getGeneralSearch', () => {
  let req: any;
  let res: any;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'GET',
      url: '/search',
      query: { q: 'term' },
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return cached response if available', async () => {
    const mockData = { data: { result: 'cached' } };
    (payloadToCacheKey as jest.Mock).mockReturnValue('mock-cache-key');
    (getCached as jest.Mock).mockResolvedValue(mockData);

    const sendSpy = jest.spyOn(res, 'json');

    await getGeneralSearch(req, res);

    expect(getCached).toHaveBeenCalledWith(req, 'mock-cache-key');
    expect(sendSpy).toHaveBeenCalledWith(expect.objectContaining({ data: { result: 'cached' }, status: 'success' }));
  });

  it('should fetch from uepRequest if cache is missed, and then save to cache', async () => {
    const uepResponse = { result: 'uep-data' };
    (payloadToCacheKey as jest.Mock).mockReturnValue('mock-cache-key');
    (getCached as jest.Mock).mockResolvedValue(null);
    (uepRequest as jest.Mock).mockResolvedValue(uepResponse);

    const sendSpy = jest.spyOn(res, 'json');

    await getGeneralSearch(req, res);

    expect(getCached).toHaveBeenCalledWith(req, 'mock-cache-key');
    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: expect.stringContaining('/generalSearch'),
      method: 'GET',
      req,
      params: { q: 'term' },
    });
    expect(saveToCache).toHaveBeenCalledWith(req, 'mock-cache-key', uepResponse);
    expect(sendSpy).toHaveBeenCalledWith(expect.objectContaining({ data: { result: 'uep-data' }, status: 'success' }));
  });

  it('should handle error using handleUEPRequestError', async () => {
    const error = new Error('Test error');
    (payloadToCacheKey as jest.Mock).mockReturnValue('mock-cache-key');
    (getCached as jest.Mock).mockResolvedValue(null);
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await getGeneralSearch(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
