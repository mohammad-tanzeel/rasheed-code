import { Request } from 'express';
import { getCached, saveToCache } from 'utils/cacaheHandler';
import makeAPIsConfig from './makeAPIsConfig';
import { deleteHandler } from './deleteHandler';
import { fetchHandler } from './fetchHandler';
import { saveHandler } from './saveHandler';

export const getCvSsKeyFromReq = (req: Request) => {
  // eslint-disable-next-line prefer-destructuring
  const parsedCVSSKey: string = (req.headers['parsedcvsskey'] || '') as string;
  if (!parsedCVSSKey) return '';
  return parsedCVSSKey;
};

export const getProfileDataFromIO = async (req: Request, parsedCVSSKeyParam?: string) => {
  let parsedCVSSKey = parsedCVSSKeyParam;
  if (!parsedCVSSKey) parsedCVSSKey = getCvSsKeyFromReq(req);
  const parsedDataFromIO = await getCached(req, `uep-cv-parsing-${parsedCVSSKey}`);
  if (!parsedDataFromIO?.data) return null;
  return parsedDataFromIO;
};

export const saveProfileDataToIO = async (req: Request, parsedDataFromIOParam: any) => {
  const parsedCVSSKey: string = getCvSsKeyFromReq(req);
  saveToCache(req, `uep-cv-parsing-${parsedCVSSKey}`, parsedDataFromIOParam);
};

export const checkForCache = async (req: Request, parsedDataFromIO: any) => {
  const apiName: string = req.url.replace('/v1/', '');
  if (apiName.includes('fetch')) {
    return fetchHandler(parsedDataFromIO, apiName);
  } else if (apiName.includes('delete')) {
    const { ssKey } = req.params;
    const updatedParsedData = deleteHandler(parsedDataFromIO, apiName, ssKey);
    await saveProfileDataToIO(req, updatedParsedData);
    // saveToCache(req, parsedCVSSKey, updatedParsedData?.data);
    return {};
  } else if (apiName.includes('save')) {
    const { body } = req;
    const updatedParsedData = await saveHandler(req, {
      parsedDataFromIO,
      apiName,
      payload: { ...body },
    });
    await saveProfileDataToIO(req, updatedParsedData);
    return {};
  }
  return null;
};

export { makeAPIsConfig };
