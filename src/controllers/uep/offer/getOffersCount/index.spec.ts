import { Request, Response } from 'express';
import getOfferCount from './';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';

jest.mock('@tamm/response');
jest.mock('config/environment/service');
jest.mock('services/errorHandling');
jest.mock('services/uepRequest');

describe('getOfferCount controller', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  const mockUepRequest = uepRequest as jest.MockedFunction<typeof uepRequest>;
  const mockCreateSuccessResponse = createSuccessResponse as jest.MockedFunction<typeof createSuccessResponse>;
  const mockHandleUEPRequestError = handleUEPRequestError as jest.MockedFunction<typeof handleUEPRequestError>;

  beforeEach(() => {
    req = {};
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    jest.clearAllMocks();
  });

  it('should successfully return offer count', async () => {
    const mockResponse = { count: 5, offers: [] };
    mockUepRequest.mockResolvedValue(mockResponse);

    await getOfferCount(req as Request, res as Response);

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getOfferCount,
      method: 'GET',
      req: req,
    });
    expect(mockCreateSuccessResponse).toHaveBeenCalledWith(res, 200, mockResponse);
  });

  it('should handle uepRequest success with empty response', async () => {
    const mockResponse = {};
    mockUepRequest.mockResolvedValue(mockResponse);

    await getOfferCount(req as Request, res as Response);

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getOfferCount,
      method: 'GET',
      req: req,
    });
    expect(mockCreateSuccessResponse).toHaveBeenCalledWith(res, 200, mockResponse);
  });

  it('should handle uepRequest error', async () => {
    const mockError = new Error('Request failed');
    mockUepRequest.mockRejectedValue(mockError);

    await getOfferCount(req as Request, res as Response);

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getOfferCount,
      method: 'GET',
      req: req,
    });
    expect(mockHandleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
  });

  it('should handle network timeout error', async () => {
    const timeoutError = new Error('Network timeout');
    timeoutError.name = 'TimeoutError';
    mockUepRequest.mockRejectedValue(timeoutError);

    await getOfferCount(req as Request, res as Response);

    expect(mockHandleUEPRequestError).toHaveBeenCalledWith(timeoutError, req, res);
  });

  it('should handle unexpected errors', async () => {
    const unexpectedError = { message: 'Unexpected error', code: 500 };
    mockUepRequest.mockRejectedValue(unexpectedError);

    await getOfferCount(req as Request, res as Response);

    expect(mockHandleUEPRequestError).toHaveBeenCalledWith(unexpectedError, req, res);
  });

  it('should use correct endpoint configuration', async () => {
    const mockResponse = { count: 3 };
    mockUepRequest.mockResolvedValue(mockResponse);

    await getOfferCount(req as Request, res as Response);

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getOfferCount,
      method: 'GET',
      req: req,
    });
  });

  it('should pass request object correctly', async () => {
    const mockResponse = { count: 10 };
    const reqWithHeaders = {
      headers: { authorization: 'Bearer token123' },
      user: { id: 'user123' },
    } as unknown as Request;
    mockUepRequest.mockResolvedValue(mockResponse);

    await getOfferCount(reqWithHeaders, res as Response);

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.getOfferCount,
      method: 'GET',
      req: reqWithHeaders,
    });
  });
});
