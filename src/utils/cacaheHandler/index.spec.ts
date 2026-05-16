import httpMocks from 'node-mocks-http';
import { getCacheByKey, setCache } from '../../services/ioMemory';
import { getCached, saveToCache } from './index';
import { RequestMock } from '../types';

jest.mock('../../services/ioMemory');

describe('Cache Handler', () => {
  let req: httpMocks.MockRequest<RequestMock>;

  beforeEach(() => {
    req = httpMocks.createRequest();
    jest.clearAllMocks();
  });

  describe('getCached', () => {
    it('should return cached data when cache hit occurs', async () => {
      const cacheKey = 'test-key';
      const cachedData = { id: 1, name: 'Test Data' };

      (getCacheByKey as jest.Mock).mockResolvedValue(cachedData);

      const result = await getCached(req, cacheKey);

      expect(getCacheByKey).toHaveBeenCalledWith(req, cacheKey);
      expect(result).toEqual(cachedData);
    });

    it('should return null when cache miss occurs', async () => {
      const cacheKey = 'non-existent-key';

      (getCacheByKey as jest.Mock).mockResolvedValue(null);

      const result = await getCached(req, cacheKey);

      expect(getCacheByKey).toHaveBeenCalledWith(req, cacheKey);
      expect(result).toBeNull();
    });

    it('should return null when getCacheByKey throws an error', async () => {
      const cacheKey = 'error-key';
      const error = new Error('Cache service unavailable');

      (getCacheByKey as jest.Mock).mockRejectedValue(error);

      const result = await getCached(req, cacheKey);

      expect(getCacheByKey).toHaveBeenCalledWith(req, cacheKey);
      expect(result).toBeNull();
    });

    it('should handle network timeout errors gracefully', async () => {
      const cacheKey = 'timeout-key';
      const timeoutError = new Error('Request timeout');
      timeoutError.name = 'TimeoutError';

      (getCacheByKey as jest.Mock).mockRejectedValue(timeoutError);

      const result = await getCached(req, cacheKey);

      expect(result).toBeNull();
    });

    it('should handle undefined cache key', async () => {
      const cacheKey = undefined as any;

      (getCacheByKey as jest.Mock).mockResolvedValue(null);

      const result = await getCached(req, cacheKey);

      expect(getCacheByKey).toHaveBeenCalledWith(req, cacheKey);
      expect(result).toBeNull();
    });

    it('should handle empty string cache key', async () => {
      const cacheKey = '';

      (getCacheByKey as jest.Mock).mockResolvedValue(null);

      const result = await getCached(req, cacheKey);

      expect(getCacheByKey).toHaveBeenCalledWith(req, cacheKey);
      expect(result).toBeNull();
    });

    it('should handle complex cached data structures', async () => {
      const cacheKey = 'complex-data';
      const complexData = {
        user: { id: 1, name: 'John' },
        permissions: ['read', 'write'],
        metadata: { timestamp: '2023-06-15', version: '1.0' },
      };

      (getCacheByKey as jest.Mock).mockResolvedValue(complexData);

      const result = await getCached(req, cacheKey);

      expect(result).toEqual(complexData);
    });
  });

  describe('saveToCache', () => {
    it('should save data to cache successfully', async () => {
      const cacheKey = 'save-key';
      const data = { id: 1, name: 'Test Data' };
      const expectedResult = { success: true };

      (setCache as jest.Mock).mockResolvedValue(expectedResult);

      const result = await saveToCache(req, cacheKey, data);

      expect(setCache).toHaveBeenCalledWith(req, cacheKey, data);
      expect(result).toEqual(expectedResult);
    });

    it('should handle cache save failures', async () => {
      const cacheKey = 'fail-key';
      const data = { id: 1, name: 'Test Data' };
      const error = new Error('Cache save failed');

      (setCache as jest.Mock).mockRejectedValue(error);

      await expect(saveToCache(req, cacheKey, data)).rejects.toThrow('Cache save failed');
      expect(setCache).toHaveBeenCalledWith(req, cacheKey, data);
    });

    it('should save null data to cache', async () => {
      const cacheKey = 'null-key';
      const data = null;
      const expectedResult = { success: true };

      (setCache as jest.Mock).mockResolvedValue(expectedResult);

      const result = await saveToCache(req, cacheKey, data);

      expect(setCache).toHaveBeenCalledWith(req, cacheKey, data);
      expect(result).toEqual(expectedResult);
    });

    it('should save undefined data to cache', async () => {
      const cacheKey = 'undefined-key';
      const data = undefined;
      const expectedResult = { success: true };

      (setCache as jest.Mock).mockResolvedValue(expectedResult);

      const result = await saveToCache(req, cacheKey, data);

      expect(setCache).toHaveBeenCalledWith(req, cacheKey, data);
      expect(result).toEqual(expectedResult);
    });

    it('should save complex data structures to cache', async () => {
      const cacheKey = 'complex-save';
      const data = {
        users: [
          { id: 1, name: 'John' },
          { id: 2, name: 'Jane' },
        ],
        metadata: { count: 2, lastUpdated: new Date().toISOString() },
      };
      const expectedResult = { success: true, key: cacheKey };

      (setCache as jest.Mock).mockResolvedValue(expectedResult);

      const result = await saveToCache(req, cacheKey, data);

      expect(setCache).toHaveBeenCalledWith(req, cacheKey, data);
      expect(result).toEqual(expectedResult);
    });

    it('should handle empty string as cache key for save', async () => {
      const cacheKey = '';
      const data = { test: 'data' };
      const expectedResult = { success: true };

      (setCache as jest.Mock).mockResolvedValue(expectedResult);

      const result = await saveToCache(req, cacheKey, data);

      expect(setCache).toHaveBeenCalledWith(req, cacheKey, data);
      expect(result).toEqual(expectedResult);
    });
  });
});
