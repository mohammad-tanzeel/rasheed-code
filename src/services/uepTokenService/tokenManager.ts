import { Request, Response } from 'express';
import { saveToCache } from 'utils/cacaheHandler';
import { getUEPToken } from '.';

const inFlightPromises = new Map<
  string,
  Promise<{
    response: any;
    accessToken: string;
  }>
>();

export async function getTokenForUser(req: Request, res: Response, userId: string) {
  // 🔁 Wait if another request is already fetching
  if (inFlightPromises.has(userId)) {
    return inFlightPromises.get(userId)!;
  }

  // 🧠 Generate and cache the token
  const tokenPromise = getUEPToken(req, res).then(async ({ response }) => {
    const { osuid, tokenExpiresAt } = response;
    await saveToCache(req, userId, { token: osuid, tokenExpiresAt });
    inFlightPromises.delete(userId);
    return osuid;
  });

  inFlightPromises.set(userId, tokenPromise);
  return tokenPromise;
}
