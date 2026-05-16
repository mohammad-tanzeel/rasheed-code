import getOffers from './index';
import httpMocks from 'node-mocks-http';
import { RequestMock, ResponseMock } from 'utils/types';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  createErrorResponse: jest.fn(),
  handleUEPRequestError: jest.fn(),
}));

describe('getOffers controller', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'POST',
      body: {
        status: 'pending',
        limit: 10,
      },
      headers: {
        OSUID: 'mock-osuid',
        'Content-Type': 'application/json',
      },
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  describe('successful requests', () => {
    it('should default page to 1 if not provided and call uepRequest', async () => {
      const mockResponse = {
        offers: [
          { id: '1', jobTitle: 'Software Engineer', status: 'pending' },
          { id: '2', jobTitle: 'Product Manager', status: 'accepted' },
        ],
        totalCount: 2,
        currentPage: 1,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getOffers,
        method: 'POST',
        req,
        formData: {
          status: 'pending',
          limit: 10,
          page: 1,
        },
      });

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data).toEqual(expect.objectContaining({ data: mockResponse }));
    });

    it('should use provided page if present in request body', async () => {
      req.body.page = 3;
      const mockResponse = {
        offers: [{ id: '3', jobTitle: 'Data Scientist', status: 'pending' }],
        totalCount: 1,
        currentPage: 3,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getOffers,
        method: 'POST',
        req,
        formData: {
          status: 'pending',
          limit: 10,
          page: 3,
        },
      });

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data).toEqual(expect.objectContaining({ data: mockResponse }));
    });

    it('should handle empty request body and default page to 1', async () => {
      req.body = {};
      const mockResponse = {
        offers: [],
        totalCount: 0,
        currentPage: 1,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getOffers,
        method: 'POST',
        req,
        formData: {
          page: 1,
        },
      });

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data).toEqual(expect.objectContaining({ data: mockResponse }));
    });

    it('should handle complex request body with multiple filters', async () => {
      req.body = {
        status: 'accepted',
        jobTitle: 'Engineer',
        companyName: 'Tech Corp',
        dateFrom: '2024-01-01',
        dateTo: '2024-12-31',
        page: 2,
        limit: 20,
      };
      const mockResponse = {
        offers: [{ id: '1', jobTitle: 'Software Engineer', company: 'Tech Corp', status: 'accepted' }],
        totalCount: 1,
        currentPage: 2,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getOffers,
        method: 'POST',
        req,
        formData: {
          status: 'accepted',
          jobTitle: 'Engineer',
          companyName: 'Tech Corp',
          dateFrom: '2024-01-01',
          dateTo: '2024-12-31',
          page: 2,
          limit: 20,
        },
      });

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data).toEqual(expect.objectContaining({ data: mockResponse }));
    });

    it('should handle falsy page value and default to 1', async () => {
      req.body.page = 0;
      const mockResponse = {
        offers: [],
        totalCount: 0,
        currentPage: 1,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getOffers,
        method: 'POST',
        req,
        formData: {
          status: 'pending',
          limit: 10,
          page: 1,
        },
      });

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data).toEqual(expect.objectContaining({ data: mockResponse }));
    });

    it('should handle null page value and default to 1', async () => {
      req.body.page = null;
      const mockResponse = {
        offers: [],
        totalCount: 0,
        currentPage: 1,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getOffers,
        method: 'POST',
        req,
        formData: {
          status: 'pending',
          limit: 10,
          page: 1,
        },
      });

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data).toEqual(expect.objectContaining({ data: mockResponse }));
    });

    it('should handle undefined page value and default to 1', async () => {
      req.body.page = undefined;
      const mockResponse = {
        offers: [],
        totalCount: 0,
        currentPage: 1,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getOffers,
        method: 'POST',
        req,
        formData: {
          status: 'pending',
          limit: 10,
          page: 1,
        },
      });

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data).toEqual(expect.objectContaining({ data: mockResponse }));
    });
  });

  describe('error handling', () => {
    it('should handle uepRequest errors with handleUEPRequestError', async () => {
      const mockError = new Error('UEP service error');
      (uepRequest as jest.Mock).mockRejectedValue(mockError);

      await getOffers(req, res);

      expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
    });

    it('should handle network errors', async () => {
      const mockError = new Error('Network timeout');
      (uepRequest as jest.Mock).mockRejectedValue(mockError);

      await getOffers(req, res);

      expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
    });

    it('should handle API response errors', async () => {
      const mockError = {
        status: 400,
        message: 'Bad Request',
        data: { error: 'Invalid parameters' },
      };
      (uepRequest as jest.Mock).mockRejectedValue(mockError);

      await getOffers(req, res);

      expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
    });

    it('should handle unexpected errors', async () => {
      const mockError = new TypeError('Unexpected type error');
      (uepRequest as jest.Mock).mockRejectedValue(mockError);

      await getOffers(req, res);

      expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
    });
  });

  describe('request body handling', () => {
    it('should preserve all original request body properties', async () => {
      req.body = {
        status: 'pending',
        limit: 10,
        page: 2,
        customField: 'customValue',
        nestedObject: { key: 'value' },
        arrayField: [1, 2, 3],
      };
      const mockResponse = { offers: [] };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getOffers,
        method: 'POST',
        req,
        formData: {
          status: 'pending',
          limit: 10,
          page: 2,
          customField: 'customValue',
          nestedObject: { key: 'value' },
          arrayField: [1, 2, 3],
        },
      });
    });

    it('should handle request body with only page parameter', async () => {
      req.body = { page: 5 };
      const mockResponse = { offers: [] };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getOffers,
        method: 'POST',
        req,
        formData: {
          page: 5,
        },
      });
    });

    it('should handle request body with no parameters', async () => {
      req.body = {};
      const mockResponse = { offers: [] };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getOffers,
        method: 'POST',
        req,
        formData: {
          page: 1,
        },
      });
    });
  });

  describe('response handling', () => {
    it('should return successful response with correct structure', async () => {
      const mockResponse = {
        offers: [{ id: '1', jobTitle: 'Software Engineer', status: 'pending' }],
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalCount: 1,
        },
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data).toHaveProperty('data');
      expect(data.data).toEqual(mockResponse);
      expect(data).toHaveProperty('status');
      expect(data.status).toBe('success');
    });

    it('should handle empty offers response', async () => {
      const mockResponse = {
        offers: [],
        pagination: {
          currentPage: 1,
          totalPages: 0,
          totalCount: 0,
        },
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data.data).toEqual(mockResponse);
    });

    it('should handle large offers response', async () => {
      const mockOffers = Array.from({ length: 100 }, (_, i) => ({
        id: `${i + 1}`,
        jobTitle: `Job ${i + 1}`,
        status: i % 2 === 0 ? 'pending' : 'accepted',
      }));
      const mockResponse = {
        offers: mockOffers,
        pagination: {
          currentPage: 1,
          totalPages: 5,
          totalCount: 100,
        },
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getOffers(req, res);

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data.data.offers).toHaveLength(100);
      expect(data.data.pagination.totalCount).toBe(100);
    });
  });
});
