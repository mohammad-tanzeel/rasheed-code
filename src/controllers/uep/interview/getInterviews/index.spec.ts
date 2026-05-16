import getInterviews from './index';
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

describe('getInterviews controller', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'POST',
      body: {
        status: 'scheduled',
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
        interviews: [
          { id: '1', jobTitle: 'Software Engineer', status: 'scheduled', date: '2024-01-15' },
          { id: '2', jobTitle: 'Product Manager', status: 'completed', date: '2024-01-10' },
        ],
        totalCount: 2,
        currentPage: 1,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getInterviews,
        method: 'POST',
        req,
        formData: {
          status: 'scheduled',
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
        interviews: [{ id: '3', jobTitle: 'Data Scientist', status: 'scheduled', date: '2024-01-20' }],
        totalCount: 1,
        currentPage: 3,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getInterviews,
        method: 'POST',
        req,
        formData: {
          status: 'scheduled',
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
        interviews: [],
        totalCount: 0,
        currentPage: 1,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getInterviews,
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
        status: 'completed',
        jobTitle: 'Engineer',
        companyName: 'Tech Corp',
        dateFrom: '2024-01-01',
        dateTo: '2024-12-31',
        page: 2,
        limit: 20,
      };
      const mockResponse = {
        interviews: [{ id: '1', jobTitle: 'Software Engineer', company: 'Tech Corp', status: 'completed' }],
        totalCount: 1,
        currentPage: 2,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getInterviews,
        method: 'POST',
        req,
        formData: {
          status: 'completed',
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
        interviews: [],
        totalCount: 0,
        currentPage: 1,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getInterviews,
        method: 'POST',
        req,
        formData: {
          status: 'scheduled',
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
        interviews: [],
        totalCount: 0,
        currentPage: 1,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getInterviews,
        method: 'POST',
        req,
        formData: {
          status: 'scheduled',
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
        interviews: [],
        totalCount: 0,
        currentPage: 1,
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getInterviews,
        method: 'POST',
        req,
        formData: {
          status: 'scheduled',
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

      await getInterviews(req, res);

      expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
    });

    it('should handle network errors', async () => {
      const mockError = new Error('Network timeout');
      (uepRequest as jest.Mock).mockRejectedValue(mockError);

      await getInterviews(req, res);

      expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
    });

    it('should handle API response errors', async () => {
      const mockError = {
        status: 400,
        message: 'Bad Request',
        data: { error: 'Invalid parameters' },
      };
      (uepRequest as jest.Mock).mockRejectedValue(mockError);

      await getInterviews(req, res);

      expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
    });

    it('should handle unexpected errors', async () => {
      const mockError = new TypeError('Unexpected type error');
      (uepRequest as jest.Mock).mockRejectedValue(mockError);

      await getInterviews(req, res);

      expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
    });
  });

  describe('request body handling', () => {
    it('should preserve all original request body properties', async () => {
      req.body = {
        status: 'scheduled',
        limit: 10,
        page: 2,
        customField: 'customValue',
        nestedObject: { key: 'value' },
        arrayField: [1, 2, 3],
      };
      const mockResponse = { interviews: [] };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getInterviews,
        method: 'POST',
        req,
        formData: {
          status: 'scheduled',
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
      const mockResponse = { interviews: [] };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getInterviews,
        method: 'POST',
        req,
        formData: {
          page: 5,
        },
      });
    });

    it('should handle request body with no parameters', async () => {
      req.body = {};
      const mockResponse = { interviews: [] };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      expect(uepRequest).toHaveBeenCalledWith({
        endpoint: config.uep.v1.getInterviews,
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
        interviews: [{ id: '1', jobTitle: 'Software Engineer', status: 'scheduled', date: '2024-01-15' }],
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalCount: 1,
        },
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data).toHaveProperty('data');
      expect(data.data).toEqual(mockResponse);
      expect(data).toHaveProperty('status');
      expect(data.status).toBe('success');
    });

    it('should handle empty interviews response', async () => {
      const mockResponse = {
        interviews: [],
        pagination: {
          currentPage: 1,
          totalPages: 0,
          totalCount: 0,
        },
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data.data).toEqual(mockResponse);
    });

    it('should handle large interviews response', async () => {
      const mockInterviews = Array.from({ length: 100 }, (_, i) => ({
        id: `${i + 1}`,
        jobTitle: `Job ${i + 1}`,
        status: i % 2 === 0 ? 'scheduled' : 'completed',
        date: `2024-01-${String(i + 1).padStart(2, '0')}`,
      }));
      const mockResponse = {
        interviews: mockInterviews,
        pagination: {
          currentPage: 1,
          totalPages: 5,
          totalCount: 100,
        },
      };
      (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

      await getInterviews(req, res);

      const data = res._getJSONData();
      expect(res.statusCode).toBe(200);
      expect(data.data.interviews).toHaveLength(100);
      expect(data.data.pagination.totalCount).toBe(100);
    });
  });
});
