import getLookups from './index';
import * as cacheModule from 'utils/cacaheHandler';
import uepRequest from 'services/uepRequest';
import * as responseModule from '@tamm/response';
import { handleUEPRequestError } from 'services/errorHandling';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling');

describe('getLookups controller', () => {
  const mockRes = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
  } as any;

  const mockCreateSuccessResponse = jest.fn();
  const mockGetCached = jest.fn();
  const mockSaveToCache = jest.fn();
  const mockHandleUEPRequestError = jest.fn();

  beforeAll(() => {
    // Override actual implementations
    (responseModule as any).createSuccessResponse = mockCreateSuccessResponse;
    (cacheModule as any).getCached = mockGetCached;
    (cacheModule as any).saveToCache = mockSaveToCache;
    (handleUEPRequestError as jest.Mock) = mockHandleUEPRequestError;
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return cached data if available', async () => {
    const mockCachedData = { data: [{ id: 1, name: 'Cached Lookup' }] };

    mockGetCached.mockResolvedValue(mockCachedData);

    const mockReq = {
      body: {
        lookupType: 'gender',
        pageSize: 10,
      },
    } as any;

    await getLookups(mockReq, mockRes);

    expect(mockGetCached).toHaveBeenCalled();
    expect(mockCreateSuccessResponse).toHaveBeenCalledWith(mockRes, 200, mockCachedData.data);
    expect(uepRequest).not.toHaveBeenCalled();
    expect(mockSaveToCache).not.toHaveBeenCalled();
  });

  it('should fetch data from UEP when cache is empty and default pageNumber to 1', async () => {
    const mockResponseData = [{ id: 1, name: 'Fresh Lookup' }];

    mockGetCached.mockResolvedValue(null);
    (uepRequest as jest.Mock).mockResolvedValue(mockResponseData);

    const mockReq = {
      body: {
        lookupType: 'gender',
        pageSize: 10,
      },
    } as any;

    await getLookups(mockReq, mockRes);

    expect(mockGetCached).toHaveBeenCalled();
    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: '/gateway/TammJourneyUep/2.0/configurationManagement/lookups',
      method: 'POST',
      req: mockReq,
      formData: {
        lookupType: 1,
        pageSize: 10,
        pageNumber: 1,
      },
    });
    expect(mockSaveToCache).toHaveBeenCalled();
    expect(mockCreateSuccessResponse).toHaveBeenCalledWith(mockRes, 200, mockResponseData);
  });

  it('should use provided pageNumber when present', async () => {
    const mockResponseData = [{ id: 1, name: 'Fresh Lookup' }];

    mockGetCached.mockResolvedValue(null);
    (uepRequest as jest.Mock).mockResolvedValue(mockResponseData);

    const mockReq = {
      body: {
        lookupType: 'gender',
        pageSize: 10,
        pageNumber: 2,
      },
    } as any;

    await getLookups(mockReq, mockRes);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: '/gateway/TammJourneyUep/2.0/configurationManagement/lookups',
      method: 'POST',
      req: mockReq,
      formData: {
        lookupType: 1,
        pageSize: 10,
        pageNumber: 2,
      },
    });
  });

  it('should handle errors correctly', async () => {
    const mockError = new Error('UEP request failed');

    mockGetCached.mockResolvedValue(null);
    (uepRequest as jest.Mock).mockRejectedValue(mockError);

    const mockReq = {
      body: {
        lookupType: 'gender',
      },
    } as any;

    await getLookups(mockReq, mockRes);

    expect(mockHandleUEPRequestError).toHaveBeenCalledWith(mockError, mockReq, mockRes);
  });
});
