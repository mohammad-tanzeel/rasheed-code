import discardParsedCVResult from './index';
import httpMocks from 'node-mocks-http';
import { handleUEPRequestError } from 'services/errorHandling';
import { getCvSsKeyFromReq, saveProfileDataToIO } from 'utils/parseCVHandler';

jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));
jest.mock('utils/parseCVHandler', () => ({
  getCvSsKeyFromReq: jest.fn(),
  saveProfileDataToIO: jest.fn(),
}));

describe('discardParsedCVResult Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'DELETE',
      url: '/v1/discardParsedCVResult',
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and success response when cvSSKey is provided', async () => {
    const mockCvSsKey = 'cv-123';
    (getCvSsKeyFromReq as jest.Mock).mockReturnValue(mockCvSsKey);
    (saveProfileDataToIO as jest.Mock).mockResolvedValue(undefined);

    await discardParsedCVResult(req, res);

    const data = res._getJSONData();

    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: {},
    });
    expect(getCvSsKeyFromReq).toHaveBeenCalledWith(req);
    expect(saveProfileDataToIO).toHaveBeenCalledWith(req, {});
  });

  it('should return 200 and success response when cvSSKey is empty', async () => {
    (getCvSsKeyFromReq as jest.Mock).mockReturnValue('');

    await discardParsedCVResult(req, res);

    const data = res._getJSONData();

    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: {},
    });
    expect(getCvSsKeyFromReq).toHaveBeenCalledWith(req);
    expect(saveProfileDataToIO).not.toHaveBeenCalled();
  });

  it('should return 200 and success response when cvSSKey is null', async () => {
    (getCvSsKeyFromReq as jest.Mock).mockReturnValue(null);

    await discardParsedCVResult(req, res);

    const data = res._getJSONData();

    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: {},
    });
    expect(getCvSsKeyFromReq).toHaveBeenCalledWith(req);
    expect(saveProfileDataToIO).not.toHaveBeenCalled();
  });

  it('should handle getCvSsKeyFromReq throwing an error', async () => {
    const mockError = new Error('Header parsing failed');
    (getCvSsKeyFromReq as jest.Mock).mockImplementation(() => {
      throw mockError;
    });
    (handleUEPRequestError as jest.Mock).mockReturnValue({ error: true });

    await discardParsedCVResult(req, res);

    expect(getCvSsKeyFromReq).toHaveBeenCalledWith(req);
    expect(saveProfileDataToIO).not.toHaveBeenCalled();
    expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
  });
});
