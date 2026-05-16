import { Request } from 'express';
import httpMocks from 'node-mocks-http';
import getLookupData from './getLookupData';
import uepRequest from 'services/uepRequest';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('config/environment/service', () => ({
  uep: {
    v1: {
      getLookups: 'https://api.example.com/v1/lookups',
    },
  },
  log: {
    level: 'info',
  },
  projectName: 'test-project',
}));

const mockUepRequest = uepRequest as jest.MockedFunction<typeof uepRequest>;

describe('parseCVHandler/getLookupData', () => {
  let mockReq: httpMocks.MockRequest<Request>;

  beforeEach(() => {
    mockReq = httpMocks.createRequest();
    jest.clearAllMocks();
  });

  it('should call uepRequest with single lookupId', async () => {
    const mockResponse = {
      items: [{ id: 1, name: { en: 'Software Engineer', ar: 'مهندس برمجيات' } }],
    };

    mockUepRequest.mockResolvedValue(mockResponse);

    const result = await getLookupData(mockReq, {
      lookupType: 100,
      lookupId: 1,
    });

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getLookups,
      method: 'POST',
      req: mockReq,
      formData: {
        lookupType: 100,
        pageNumber: 1,
        lookupId: 1,
      },
    });

    expect(result).toEqual(mockResponse);
  });

  it('should call uepRequest with multiple lookupIds', async () => {
    const mockResponse = {
      items: [
        { id: 1, name: { en: 'Software Engineer', ar: 'مهندس برمجيات' } },
        { id: 2, name: { en: 'Data Scientist', ar: 'عالم بيانات' } },
      ],
    };

    mockUepRequest.mockResolvedValue(mockResponse);

    const result = await getLookupData(mockReq, {
      lookupType: 100,
      lookupIds: [1, 2],
    });

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getLookups,
      method: 'POST',
      req: mockReq,
      formData: {
        lookupType: 100,
        pageNumber: 1,
        lookupIds: [1, 2],
      },
    });

    expect(result).toEqual(mockResponse);
  });

  it('should handle empty lookupIds array', async () => {
    const mockResponse = { items: [] };
    mockUepRequest.mockResolvedValue(mockResponse);

    const result = await getLookupData(mockReq, {
      lookupType: 100,
      lookupIds: [],
    });

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getLookups,
      method: 'POST',
      req: mockReq,
      formData: {
        lookupType: 100,
        pageNumber: 1,
        lookupIds: [],
      },
    });

    expect(result).toEqual(mockResponse);
  });

  it('should handle different lookup types', async () => {
    const mockResponse = {
      items: [{ id: 5, name: { en: 'Bachelor', ar: 'بكالوريوس' } }],
    };

    mockUepRequest.mockResolvedValue(mockResponse);

    await getLookupData(mockReq, {
      lookupType: 200,
      lookupId: 5,
    });

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getLookups,
      method: 'POST',
      req: mockReq,
      formData: {
        lookupType: 200,
        pageNumber: 1,
        lookupId: 5,
      },
    });
  });

  it('should always include pageNumber as 1', async () => {
    mockUepRequest.mockResolvedValue({ items: [] });

    await getLookupData(mockReq, {
      lookupType: 300,
      lookupId: 10,
    });

    expect(mockUepRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        formData: expect.objectContaining({
          pageNumber: 1,
        }),
      }),
    );
  });

  it('should handle uepRequest errors', async () => {
    const mockError = new Error('Network error');
    mockUepRequest.mockRejectedValue(mockError);

    await expect(
      getLookupData(mockReq, {
        lookupType: 100,
        lookupId: 1,
      }),
    ).rejects.toThrow('Network error');
  });

  it('should pass request object to uepRequest', async () => {
    mockReq.headers.authorization = 'Bearer token123';
    mockUepRequest.mockResolvedValue({ items: [] });

    await getLookupData(mockReq, {
      lookupType: 100,
      lookupId: 1,
    });

    expect(mockUepRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        req: mockReq,
      }),
    );
  });

  it('should use correct endpoint from config', async () => {
    mockUepRequest.mockResolvedValue({ items: [] });

    await getLookupData(mockReq, {
      lookupType: 100,
      lookupId: 1,
    });

    expect(mockUepRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        endpoint: 'https://api.example.com/v1/lookups',
        method: 'POST',
      }),
    );
  });

  it('should handle large lookupIds arrays', async () => {
    const largeLookupIds = Array.from({ length: 100 }, (_, i) => i + 1);
    const mockResponse = { items: [] };
    mockUepRequest.mockResolvedValue(mockResponse);

    const result = await getLookupData(mockReq, {
      lookupType: 100,
      lookupIds: largeLookupIds,
    });

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getLookups,
      method: 'POST',
      req: mockReq,
      formData: {
        lookupType: 100,
        pageNumber: 1,
        lookupIds: largeLookupIds,
      },
    });

    expect(result).toEqual(mockResponse);
  });
});
