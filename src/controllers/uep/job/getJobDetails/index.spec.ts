import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import getDiscoverJobDetails from './index';

jest.mock('@tamm/response', () => ({
  createSuccessResponse: jest.fn(),
}));
jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('getDiscoverJobDetails', () => {
  const mockReq = {
    params: {
      jobId: '12345',
    },
  } as unknown as Request;

  const mockRes = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
  } as unknown as Response;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return success response when uepRequest succeeds', async () => {
    const mockResponse = {
      jobId: '12345',
      title: 'Software Developer',
      description: 'Job description',
      requirements: ['JavaScript', 'Node.js'],
    };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await getDiscoverJobDetails(mockReq, mockRes);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: `${config.uep.v1.getJobDetails}/12345`,
      method: 'GET',
      req: mockReq,
    });

    expect(createSuccessResponse).toHaveBeenCalledWith(mockRes, 200, mockResponse);
    expect(handleUEPRequestError).not.toHaveBeenCalled();
  });

  it('should handle errors when uepRequest fails', async () => {
    const error = new Error('Request failed');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await getDiscoverJobDetails(mockReq, mockRes);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: `${config.uep.v1.getJobDetails}/12345`,
      method: 'GET',
      req: mockReq,
    });

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, mockReq, mockRes);
    expect(createSuccessResponse).not.toHaveBeenCalled();
  });

  it('should handle network timeout errors', async () => {
    const timeoutError = new Error('Network timeout');
    timeoutError.name = 'TimeoutError';
    (uepRequest as jest.Mock).mockRejectedValue(timeoutError);

    await getDiscoverJobDetails(mockReq, mockRes);

    expect(handleUEPRequestError).toHaveBeenCalledWith(timeoutError, mockReq, mockRes);
  });

  it('should handle missing jobId parameter', async () => {
    const mockReqWithoutJobId = {
      params: {},
    } as unknown as Request;

    const mockResponse = { message: 'Job details' };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await getDiscoverJobDetails(mockReqWithoutJobId, mockRes);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: `${config.uep.v1.getJobDetails}/undefined`,
      method: 'GET',
      req: mockReqWithoutJobId,
    });

    expect(createSuccessResponse).toHaveBeenCalledWith(mockRes, 200, mockResponse);
  });

  it('should handle empty response from uepRequest', async () => {
    const emptyResponse = null;
    (uepRequest as jest.Mock).mockResolvedValue(emptyResponse);

    await getDiscoverJobDetails(mockReq, mockRes);

    expect(createSuccessResponse).toHaveBeenCalledWith(mockRes, 200, emptyResponse);
  });

  it('should handle different jobId formats', async () => {
    const mockReqWithStringId = {
      params: {
        jobId: 'job-abc-123',
      },
    } as unknown as Request;

    const mockResponse = { jobId: 'job-abc-123', title: 'Test Job' };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await getDiscoverJobDetails(mockReqWithStringId, mockRes);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: `${config.uep.v1.getJobDetails}/job-abc-123`,
      method: 'GET',
      req: mockReqWithStringId,
    });

    expect(createSuccessResponse).toHaveBeenCalledWith(mockRes, 200, mockResponse);
  });
});
