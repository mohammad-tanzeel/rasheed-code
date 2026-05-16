import { Request } from 'express';
import { getCacheByKey, setCache } from '../../services/ioMemory';

export const getCached = async (req: Request, cacheKey: string) => {
  try {
    return await getCacheByKey(req, cacheKey);
  } catch (error) {
    return null;
  }
};

export const saveToCache = async (req: Request, cacheKey: string, data: any) => {
  return setCache(req, cacheKey, data);
};
