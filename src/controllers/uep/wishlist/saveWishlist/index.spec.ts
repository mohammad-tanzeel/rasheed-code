import saveWishlist from './index';
import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('@tamm/response', () => ({
  createSuccessResponse: jest.fn(),
}));
jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('saveWishlist', () => {
  const mockReq = {
    body: {},
  } as unknown as Request;

  const mockRes = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
  } as unknown as Response;

  it('should return success response if uepRequest succeeds', async () => {
    const mockResponse = { success: true };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await saveWishlist(mockReq, mockRes);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.wishlist.saveWishlist,
      method: 'POST',
      req: mockReq,
    });

    expect(createSuccessResponse).toHaveBeenCalledWith(mockRes, 200, mockResponse);
  });

  it('should handle errors properly if uepRequest fails', async () => {
    const error = new Error('Request failed');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await saveWishlist(mockReq, mockRes);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, mockReq, mockRes);
  });
});
