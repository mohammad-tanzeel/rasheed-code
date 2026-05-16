import { Request } from 'express';
import graphqlResponseHandler from 'utils/graphqlResponseHandler';
import { ioMemoryClient } from 'utils/ioMemoryClient';
import queries from './queries';

/**
 * list of cached data
 * @param {Request} req
 * @param {string} key
 * @returns {Promise}
 */
export const getCacheByKey = async (req: Request, key: string) => {
  const payload = await ioMemoryClient.query(
    {
      query: queries.getCacheByKey as any,
      variables: {
        key,
      },
    },
    req,
  );

  return graphqlResponseHandler(payload);
};

/**
 * save cache users to cache
 * @param {Request} req
 * @param {string} key
 * @param {any} data
 * @returns {Promise}
 */
export const setCache = async (req: Request, key: string, data: any) => {
  const payload = await ioMemoryClient.mutate(
    {
      mutation: queries.setCache as any,
      variables: {
        key,
        data,
      },
    },
    req,
  );
  return graphqlResponseHandler(payload);
};
