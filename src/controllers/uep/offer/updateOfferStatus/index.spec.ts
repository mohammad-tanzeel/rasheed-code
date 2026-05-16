import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';
import updateOfferStatus from './index';

jest.mock('@tamm/response');
jest.mock('services/errorHandling');
jest.mock('services/uepRequest');
jest.mock('config/environment/service', () => ({
  projectName: 'test-project',
  uep: {
    v1: {
      offerStatus: '/api/v1/offer/status',
    },
  },
  log: {
    level: 'info',
  },
}));

describe('updateOfferStatus controller', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockUepRequest: jest.MockedFunction<typeof uepRequest>;
  let mockCreateSuccessResponse: jest.MockedFunction<typeof createSuccessResponse>;
  let mockHandleUEPRequestError: jest.MockedFunction<typeof handleUEPRequestError>;

  beforeEach(() => {
    mockRequest = {
      body: { offerId: '123', status: 'accepted' },
    };
    mockResponse = {};
    mockUepRequest = uepRequest as jest.MockedFunction<typeof uepRequest>;
    mockCreateSuccessResponse = createSuccessResponse as jest.MockedFunction<typeof createSuccessResponse>;
    mockHandleUEPRequestError = handleUEPRequestError as jest.MockedFunction<typeof handleUEPRequestError>;

    jest.clearAllMocks();
  });

  it('should return 200 and success data on successful offer status update', async () => {
    const mockResponseData = { success: true, message: 'Offer status updated' };
    mockUepRequest.mockResolvedValue(mockResponseData);

    await updateOfferStatus(mockRequest as Request, mockResponse as Response);

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: '/api/v1/offer/status',
      method: 'PUT',
      req: mockRequest,
    });
    expect(mockCreateSuccessResponse).toHaveBeenCalledWith(mockResponse, 200, mockResponseData);
  });

  it('should handle errors correctly when uepRequest fails', async () => {
    const mockError = new Error('UEP request failed');
    mockUepRequest.mockRejectedValue(mockError);

    await updateOfferStatus(mockRequest as Request, mockResponse as Response);

    expect(mockHandleUEPRequestError).toHaveBeenCalledWith(mockError, mockRequest, mockResponse);
  });
});
