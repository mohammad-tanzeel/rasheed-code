import { getCvSsKeyFromReq, getProfileDataFromIO, saveProfileDataToIO, checkForCache } from './';
import httpMocks from 'node-mocks-http';
import { Request } from 'express';
import { getCached, saveToCache } from 'utils/cacaheHandler';
import { fetchHandler } from './fetchHandler';
import { deleteHandler } from './deleteHandler';
import { saveHandler } from './saveHandler';

jest.mock('utils/cacaheHandler');
jest.mock('./fetchHandler');
jest.mock('./deleteHandler');
jest.mock('./saveHandler');

describe('utils/parseCVHandler', () => {
  let mockReq: httpMocks.MockRequest<Request>;
  beforeEach(() => {
    mockReq = httpMocks.createRequest();
    (getCached as jest.Mock).mockImplementation((mockReq, csvKey) => Promise.resolve({}));
    (saveToCache as jest.Mock).mockImplementation((mockReq, csvKey) => Promise.resolve({}));
  });
  afterEach(() => {
    jest.clearAllMocks();
  });
  it('getCvSsKeyFromReq to be a function', () => {
    expect(typeof getCvSsKeyFromReq).toBe('function');
  });
  it('getCvSsKeyFromReq to return empty string', () => {
    expect(getCvSsKeyFromReq(mockReq)).toBe('');
  });
  it('getCvSsKeyFromReq to return parsedcvsskey', () => {
    mockReq.headers['parsedcvsskey'] = '123';
    expect(getCvSsKeyFromReq(mockReq)).toBe('123');
  });
  it('getProfileDataFromIO  to be a function', () => {
    expect(typeof getProfileDataFromIO).toBe('function');
  });
  it('getProfileDataFromIO  to be a function', () => {
    expect(typeof getProfileDataFromIO).toBe('function');
  });
  it('getProfileDataFromIO  to return object', async () => {
    (getCached as jest.Mock).mockImplementation((mockReq, csvKey) => Promise.resolve({ data: {} }));
    expect(await getProfileDataFromIO(mockReq, '123')).toMatchSnapshot();
  });
  it('getProfileDataFromIO  to return null', async () => {
    (getCached as jest.Mock).mockImplementation((mockReq, csvKey) => Promise.resolve(null));
    expect(await getProfileDataFromIO(mockReq, '123')).toBe(null);
  });
  it('getProfileDataFromIO  to return null', async () => {
    expect(await getProfileDataFromIO(mockReq)).toBe(null);
  });
  it('saveProfileDataToIO  to be a function', () => {
    expect(typeof saveProfileDataToIO).toBe('function');
  });
  it('saveProfileDataToIO  to call saveToCache', async () => {
    await saveProfileDataToIO(mockReq, {});
    expect(saveToCache).toHaveBeenCalledTimes(1);
    expect(saveToCache).toHaveBeenCalledWith(mockReq, 'uep-cv-parsing-', {});
  });
  it('checkForCache  to be a function', () => {
    expect(typeof checkForCache).toBe('function');
  });
  it('checkForCache  to call fetchHandler', async () => {
    mockReq.url = '/profile/v1/fetchAdditionalInformation';
    await checkForCache(mockReq, {});
    expect(fetchHandler).toHaveBeenCalledTimes(1);
    expect(deleteHandler).not.toHaveBeenCalled();
    expect(saveHandler).not.toHaveBeenCalled();
  });
  it('checkForCache  to call deleteHandler', async () => {
    mockReq.url = '/profile/v1/deleteCertificate';
    await checkForCache(mockReq, {});
    expect(deleteHandler).toHaveBeenCalledTimes(1);
    expect(fetchHandler).not.toHaveBeenCalled();
    expect(saveHandler).not.toHaveBeenCalled();
  });
  it('checkForCache  to call saveHandler', async () => {
    mockReq.url = '/profile/v1/saveCertificate';
    await checkForCache(mockReq, {});
    expect(saveHandler).toHaveBeenCalledTimes(1);
    expect(fetchHandler).not.toHaveBeenCalled();
    expect(deleteHandler).not.toHaveBeenCalled();
  });
  it('checkForCache  to not to call any of  fetchHandler, deleteHandler or saveHandler', async () => {
    mockReq.url = '/document/v1/download';
    await checkForCache(mockReq, {});
    expect(saveHandler).not.toHaveBeenCalled();
    expect(fetchHandler).not.toHaveBeenCalled();
    expect(deleteHandler).not.toHaveBeenCalled();
  });
});
