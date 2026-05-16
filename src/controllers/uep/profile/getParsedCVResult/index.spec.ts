import getParsedCVResult from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import { createSuccessResponse } from '@tamm/response';
import { saveProfileDataToIO, getCvSsKeyFromReq } from 'utils/parseCVHandler';
import { transformToFEFormat } from 'utils/parseCVHandler/transformToFEFormat';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));
jest.mock('@tamm/response', () => ({
  createSuccessResponse: jest.fn(),
}));
jest.mock('utils/parseCVHandler', () => ({
  saveProfileDataToIO: jest.fn(),
  getCvSsKeyFromReq: jest.fn(),
}));
jest.mock('utils/parseCVHandler/transformToFEFormat', () => ({
  transformToFEFormat: jest.fn(),
}));

describe('getParsedCVResult Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({ method: 'GET' });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return success response when cvSSKey is provided and parsing is completed', async () => {
    const mockApiResponse = {
      data: 'parsed cv data',
      isParsingCompleted: true,
    };
    const mockTransformedData = { transformedData: 'test' };

    (getCvSsKeyFromReq as jest.Mock).mockReturnValue('cv-123');
    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);
    (transformToFEFormat as jest.Mock).mockReturnValue(mockTransformedData);
    (saveProfileDataToIO as jest.Mock).mockResolvedValue(undefined);

    await getParsedCVResult(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: expect.stringContaining('cv-123'),
      method: 'GET',
      req,
    });
    expect(transformToFEFormat).toHaveBeenCalledWith(mockApiResponse);
    expect(saveProfileDataToIO).toHaveBeenCalledWith(req, mockTransformedData);
    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, mockApiResponse);
  });

  it('should return success response when cvSSKey is provided but parsing is not completed', async () => {
    const mockApiResponse = {
      data: 'parsed cv data',
      isParsingCompleted: false,
    };

    (getCvSsKeyFromReq as jest.Mock).mockReturnValue('cv-456');
    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);

    await getParsedCVResult(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: expect.stringContaining('cv-456'),
      method: 'GET',
      req,
    });
    expect(transformToFEFormat).not.toHaveBeenCalled();
    expect(saveProfileDataToIO).not.toHaveBeenCalled();
    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, mockApiResponse);
  });

  it('should return success response when parsing completed is undefined', async () => {
    const mockApiResponse = {
      data: 'parsed cv data',
      // isParsingCompleted is undefined
    };

    (getCvSsKeyFromReq as jest.Mock).mockReturnValue('cv-789');
    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);

    await getParsedCVResult(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: expect.stringContaining('cv-789'),
      method: 'GET',
      req,
    });
    expect(transformToFEFormat).not.toHaveBeenCalled();
    expect(saveProfileDataToIO).not.toHaveBeenCalled();
    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, mockApiResponse);
  });

  it('should call handleUEPRequestError if cvSSKey is missing', async () => {
    (getCvSsKeyFromReq as jest.Mock).mockReturnValue('');

    await getParsedCVResult(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      {
        status: 400,
        message: 'Bad Request: cvSSKey is required',
      },
      req,
      res,
    );
    expect(uepRequest).not.toHaveBeenCalled();
  });

  it('should call handleUEPRequestError if cvSSKey is null', async () => {
    (getCvSsKeyFromReq as jest.Mock).mockReturnValue(null);

    await getParsedCVResult(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      {
        status: 400,
        message: 'Bad Request: cvSSKey is required',
      },
      req,
      res,
    );
    expect(uepRequest).not.toHaveBeenCalled();
  });

  it('should call handleUEPRequestError if uepRequest throws an error', async () => {
    const error = new Error('Something went wrong');

    (getCvSsKeyFromReq as jest.Mock).mockReturnValue('cv-999');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await getParsedCVResult(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
