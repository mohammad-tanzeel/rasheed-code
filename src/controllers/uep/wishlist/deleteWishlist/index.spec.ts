// tests/wishlist/deleteWishlist.test.ts
import deleteWishlist from './index';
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

describe('deleteWishlist', () => {
  const mockReq = {
    params: {
      id: '12345', // Mock path parameter
    },
  } as unknown as Request;

  const mockRes = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
  } as unknown as Response;

  it('should return success response if uepRequest succeeds', async () => {
    const mockResponse = { success: true };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await deleteWishlist(mockReq, mockRes);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: `${config.uep.v1.wishlist.deleteWishlist}?request=12345`,
      method: 'DELETE',
      req: mockReq,
    });

    expect(createSuccessResponse).toHaveBeenCalledWith(mockRes, 200, mockResponse);
  });

  it('should handle errors properly if uepRequest fails', async () => {
    const error = new Error('Request failed');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await deleteWishlist(mockReq, mockRes);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, mockReq, mockRes);
  });

  it('should return 400 if missing required path parameter: id', async () => {
    const mockReqWithoutParam = {
      params: {},
    } as unknown as Request;

    await deleteWishlist(mockReqWithoutParam, mockRes);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      { status: 400, message: 'Missing required path parameter: id' },
      mockReqWithoutParam,
      mockRes,
    );
  });
});
