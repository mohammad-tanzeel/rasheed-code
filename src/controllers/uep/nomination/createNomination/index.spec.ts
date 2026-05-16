import createNominations from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import adlUpsert from 'services/adlService/upsert';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';
import { createSuccessResponse } from '@tamm/response';

jest.mock('services/uepRequest');
jest.mock('services/adlService/upsert');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));
jest.mock('@tamm/response', () => ({
  createSuccessResponse: jest.fn(),
}));
jest.mock('services/adlService/upsert');
jest.mock('utils/uep/helper');

describe('createNominations Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'POST',
      body: {
        name: 'John Doe',
        position: 'Manager',
      },
    });

    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return success response with tammAdlocker when all services succeed', async () => {
    const mockUEPResponse = {
      vacancyCode: 'VAC123',
      nomination: {
        nominationId: 'NOM456',
      },
      nominationStatus: {
        id: 2001,
        en: 'Nominated',
        ar: 'Nominated',
      },
      tammAdlocker: {
        success: true,
      },
      message: 'Nomination created',
    };

    const mockUpsertResponse = { success: true };
    const mockNominationStatus = {
      id: 2001,
      en: 'Nominated',
      ar: 'Nominated',
    };

    (uepRequest as jest.Mock).mockResolvedValue(mockUEPResponse);
    (adlUpsert as jest.Mock).mockResolvedValue(mockUpsertResponse);

    await createNominations(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.nomination.createNomination,
      method: 'POST',
      req,
    });

    expect(adlUpsert).toHaveBeenCalledWith(req, {
      refKey: 'VAC123-NOM456',
      gspCode: 'DGE/0001',
      applicationStatus: mockNominationStatus,
      metadata: { ...mockUEPResponse },
    });

    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, {
      ...mockUEPResponse,
      tammAdlocker: mockUpsertResponse,
    });
  });

  it('should handle errors when something fails', async () => {
    const error = new Error('Something went wrong');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await createNominations(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });

  it('should handle errors using handleUEPRequestError', async () => {
    const mockError = new Error('UEP failed');
    (uepRequest as jest.Mock).mockRejectedValue(mockError);

    await createNominations(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
  });
});
