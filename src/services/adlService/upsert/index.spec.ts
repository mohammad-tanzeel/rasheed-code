import upsert from './index';
import httpMocks from 'node-mocks-http';
import request from 'services/tammRequest';
import adLockerConfig from 'config/environment/adlockerinprogress';
import serviceConfig from 'config/environment/service';
import { getUserInfoWithValidation } from 'services/authService';
import { getLoggedInUserId } from 'utils/session';
import { RECORD_ACTIONS, ADGE_ID, APPLICATION_TYPE, CHANNEL } from 'constants/uep';
import { AdlUpsertApplicationData } from 'utils/uep/types';

jest.mock('services/tammRequest');
jest.mock('services/authService');
jest.mock('utils/session');
jest.mock('config/environment/adlockerinprogress');
jest.mock('config/environment/service');
jest.mock('constants/uep', () => ({
  ...jest.requireActual('constants/uep'),
  SERVICES: {
    'DGE/0001': {
      gspCode: 'DGE/0001',
      serviceId: '7140',
      refCode: '213000010',
    },
  },
}));

const mockRequest = request as jest.MockedFunction<typeof request>;
const mockGetUserInfoWithValidation = getUserInfoWithValidation as jest.MockedFunction<
  typeof getUserInfoWithValidation
>;
const mockGetLoggedInUserId = getLoggedInUserId as jest.MockedFunction<typeof getLoggedInUserId>;

// Helper function to create mock Axios response
const createMockAxiosResponse = (data: any) => ({
  data,
  status: 200,
  statusText: 'OK',
  headers: {},
  config: {} as any,
});

describe('adlService upsert', () => {
  let req: httpMocks.MockRequest<any>;
  let mockAdlApplicationData: AdlUpsertApplicationData;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'POST',
      headers: {
        Authorization: 'Bearer mock-token',
        'Auth-Third-Party-Token': 'mock-third-party-token',
      },
    });

    req.log = {
      info: jest.fn(),
      error: jest.fn(),
      child: jest.fn(),
      debug: jest.fn(),
      warn: jest.fn(),
      fatal: jest.fn(),
      setLevel: jest.fn(),
    };

    mockAdlApplicationData = {
      refKey: 'test-ref-key',
      gspCode: 'DGE/0001' as any,
      applicationStatus: {
        id: 1,
        en: 'Test Status EN',
        ar: 'Test Status AR',
      },
      metadata: {
        key1: 'value1',
        key2: 'value2',
      },
    };

    // Mock configs
    (adLockerConfig as any) = {
      baseUrl: 'https://mock-adlocker-url.com',
      endpoints: {
        upsert: '/api/upsert',
      },
    };

    (serviceConfig as any) = {
      authHeaders: {
        internal: 'X-Internal-Key',
      },
      uep: {
        apiGatewayKey: 'mock-api-gateway-key',
      },
    };

    // SERVICES is now mocked at module level

    jest.clearAllMocks();
  });

  describe('validation errors', () => {
    beforeEach(() => {
      // Set up authentication mocks for validation tests that need to pass authentication
      mockGetUserInfoWithValidation.mockResolvedValue({} as any);
      mockGetLoggedInUserId.mockReturnValue('123456789');
    });

    it('should return error when gspCode is not provided', async () => {
      const invalidData = { ...mockAdlApplicationData };
      (invalidData as any).gspCode = undefined;

      const result = await upsert(req, invalidData);

      expect(result).toBe('adlocker-upsert-error: GSP Code is not provided.');
      expect(req.log.error).toHaveBeenCalledWith('adlocker-upsert-error: GSP Code is not provided.');
    });

    it('should return error when gspCode is empty string', async () => {
      const invalidData = { ...mockAdlApplicationData, gspCode: '' as any };

      const result = await upsert(req, invalidData);

      expect(result).toBe('adlocker-upsert-error: GSP Code is not provided.');
      expect(req.log.error).toHaveBeenCalledWith('adlocker-upsert-error: GSP Code is not provided.');
    });

    it('should return error when gspCode is null', async () => {
      const invalidData = { ...mockAdlApplicationData, gspCode: null as any };

      const result = await upsert(req, invalidData);

      expect(result).toBe('adlocker-upsert-error: GSP Code is not provided.');
      expect(req.log.error).toHaveBeenCalledWith('adlocker-upsert-error: GSP Code is not provided.');
    });

    it('should return error when service details not found', async () => {
      const invalidData = { ...mockAdlApplicationData, gspCode: 'INVALID/CODE' as any };

      const result = await upsert(req, invalidData);

      expect(result).toBe('adlocker-upsert-error: Service details not found.');
      expect(req.log.error).toHaveBeenCalledWith('adlocker-upsert-error: Service details not found.');
    });
  });

  describe('authentication errors', () => {
    it('should return error when getUserInfoWithValidation fails', async () => {
      const authError = new Error('Authentication failed');
      mockGetUserInfoWithValidation.mockRejectedValue(authError);

      const result = await upsert(req, mockAdlApplicationData);

      expect(result).toBe('adlocker-upsert-error: Error: Authentication failed');
      expect(req.log.error).toHaveBeenCalledWith('adlocker-upsert-error: Error: Authentication failed');
    });

    it('should return error when userIDN is not fetched from session', async () => {
      mockGetUserInfoWithValidation.mockResolvedValue({} as any);
      mockGetLoggedInUserId.mockReturnValue(null);

      const result = await upsert(req, mockAdlApplicationData);

      expect(result).toBe('adlocker-upsert-error: userIDN not fetched from Session!');
      expect(req.log.error).toHaveBeenCalledWith('adlocker-upsert-error: userIDN not fetched from Session!');
    });

    it('should return error when userIDN is empty string', async () => {
      mockGetUserInfoWithValidation.mockResolvedValue({} as any);
      mockGetLoggedInUserId.mockReturnValue('');

      const result = await upsert(req, mockAdlApplicationData);

      expect(result).toBe('adlocker-upsert-error: userIDN not fetched from Session!');
      expect(req.log.error).toHaveBeenCalledWith('adlocker-upsert-error: userIDN not fetched from Session!');
    });
  });

  describe('successful requests', () => {
    beforeEach(() => {
      mockGetUserInfoWithValidation.mockResolvedValue({} as any);
      mockGetLoggedInUserId.mockReturnValue('123456789');
    });

    it('should handle application data without metadata', async () => {
      const dataWithoutMetadata = { ...mockAdlApplicationData };
      (dataWithoutMetadata as any).metadata = undefined;

      const mockResponse = createMockAxiosResponse({
        header: {
          status: 'success',
        },
        body: {
          data: [
            {
              id: 'test-id',
              status: 'success',
            },
          ],
        },
      });
      mockRequest.mockResolvedValue(mockResponse);

      const result = await upsert(req, dataWithoutMetadata);

      expect(result).toEqual(mockResponse.data.body.data[0]);
      expect(mockRequest).toHaveBeenCalledWith(
        {
          url: 'https://mock-adlocker-url.com/api/upsert',
          method: 'post',
          data: {
            header: {
              channelid: CHANNEL.TAMM,
            },
            body: {
              data: [
                {
                  RefCode: '7140',
                  RecordAction: RECORD_ACTIONS.INSERT,
                  ProviderStatusCode: '1',
                  ProviderStatusName_EN: 'Test Status EN',
                  ProviderStatusName_AR: 'Test Status AR',
                  UserID: '123456789',
                  ADGEID: ADGE_ID,
                  StatusDate: expect.any(String),
                  ApplicationType: APPLICATION_TYPE.APPLICATION,
                  RefKey: 'test-ref-key',
                  Metadata: {},
                },
              ],
            },
          },
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'X-Internal-Key': 'mock-api-gateway-key',
          },
        },
        req,
      );
    });

    it('should use request header when apiGatewayKey is not available', async () => {
      (serviceConfig as any).uep.apiGatewayKey = undefined;
      req.headers['x-internal-key'] = 'request-header-key';

      const mockResponse = createMockAxiosResponse({
        header: {
          status: 'success',
        },
        body: {
          data: [
            {
              id: 'test-id',
              status: 'success',
            },
          ],
        },
      });
      mockRequest.mockResolvedValue(mockResponse);

      await upsert(req, mockAdlApplicationData);

      expect(mockRequest).toHaveBeenCalledWith(
        expect.objectContaining({
          headers: expect.objectContaining({
            'X-Internal-Key': 'request-header-key',
          }),
        }),
        req,
      );
    });
  });

  describe('API response errors', () => {
    beforeEach(() => {
      mockGetUserInfoWithValidation.mockResolvedValue({} as any);
      mockGetLoggedInUserId.mockReturnValue('123456789');
    });

    it('should handle API response with error status', async () => {
      const mockResponse = createMockAxiosResponse({
        header: {
          status: 'error',
          message: 'API Error occurred',
        },
      });
      mockRequest.mockResolvedValue(mockResponse);

      const result = await upsert(req, mockAdlApplicationData);

      expect(result).toBe('adlocker-upsert-error: API Error occurred');
      expect(req.log.error).toHaveBeenCalledWith('adlocker-upsert-error: API Error occurred');
    });

    it('should handle API response with fail status', async () => {
      const mockResponse = createMockAxiosResponse({
        header: {
          status: 'fail',
          message: 'API Failed',
        },
      });
      mockRequest.mockResolvedValue(mockResponse);

      const result = await upsert(req, mockAdlApplicationData);

      expect(result).toBe('adlocker-upsert-error: API Failed');
      expect(req.log.error).toHaveBeenCalledWith('adlocker-upsert-error: API Failed');
    });

    it('should handle API response without header', async () => {
      const mockResponse = createMockAxiosResponse({
        body: {
          data: [
            {
              id: 'test-id',
              status: 'success',
            },
          ],
        },
      });
      mockRequest.mockResolvedValue(mockResponse);

      const result = await upsert(req, mockAdlApplicationData);

      expect(result).toEqual(mockResponse.data.body.data[0]);
    });

    it('should handle API response without body', async () => {
      const mockResponse = createMockAxiosResponse({
        header: {
          status: 'success',
        },
      });
      mockRequest.mockResolvedValue(mockResponse);

      const result = await upsert(req, mockAdlApplicationData);

      expect(result).toBeUndefined();
    });
  });

  describe('request errors', () => {
    beforeEach(() => {
      mockGetUserInfoWithValidation.mockResolvedValue({} as any);
      mockGetLoggedInUserId.mockReturnValue('123456789');
    });

    it('should handle network errors', async () => {
      const networkError = new Error('Network timeout');
      mockRequest.mockRejectedValue(networkError);

      const result = await upsert(req, mockAdlApplicationData);

      expect(result).toBe('adlocker-upsert-error: Error: Network timeout');
      expect(req.log.error).toHaveBeenCalledWith('adlocker-upsert-error: Error: Network timeout');
    });

    it('should handle API errors', async () => {
      const apiError = new Error('API service unavailable');
      mockRequest.mockRejectedValue(apiError);

      const result = await upsert(req, mockAdlApplicationData);

      expect(result).toBe('adlocker-upsert-error: Error: API service unavailable');
      expect(req.log.error).toHaveBeenCalledWith('adlocker-upsert-error: Error: API service unavailable');
    });

    it('should handle unexpected errors', async () => {
      const unexpectedError = new TypeError('Unexpected type error');
      mockRequest.mockRejectedValue(unexpectedError);

      const result = await upsert(req, mockAdlApplicationData);

      expect(result).toBe('adlocker-upsert-error: TypeError: Unexpected type error');
      expect(req.log.error).toHaveBeenCalledWith('adlocker-upsert-error: TypeError: Unexpected type error');
    });
  });

  describe('edge cases', () => {
    beforeEach(() => {
      mockGetUserInfoWithValidation.mockResolvedValue({} as any);
      mockGetLoggedInUserId.mockReturnValue('123456789');
    });

    it('should handle empty metadata object', async () => {
      const dataWithEmptyMetadata = { ...mockAdlApplicationData, metadata: {} };

      const mockResponse = createMockAxiosResponse({
        header: {
          status: 'success',
        },
        body: {
          data: [
            {
              id: 'test-id',
              status: 'success',
            },
          ],
        },
      });
      mockRequest.mockResolvedValue(mockResponse);

      const result = await upsert(req, dataWithEmptyMetadata);

      expect(result).toEqual(mockResponse.data.body.data[0]);
      expect(mockRequest).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            body: expect.objectContaining({
              data: expect.arrayContaining([
                expect.objectContaining({
                  Metadata: {},
                }),
              ]),
            }),
          }),
        }),
        req,
      );
    });

    it('should handle complex metadata', async () => {
      const complexMetadata = {
        stringValue: 'test',
        numberValue: 123,
        booleanValue: 'true' as any,
        objectValue: { nested: 'value' },
        arrayValue: [1, 2, 3],
      };
      const dataWithComplexMetadata = { ...mockAdlApplicationData, metadata: complexMetadata as any };

      const mockResponse = createMockAxiosResponse({
        header: {
          status: 'success',
        },
        body: {
          data: [
            {
              id: 'test-id',
              status: 'success',
            },
          ],
        },
      });
      mockRequest.mockResolvedValue(mockResponse);

      const result = await upsert(req, dataWithComplexMetadata);

      expect(result).toEqual(mockResponse.data.body.data[0]);
      expect(mockRequest).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            body: expect.objectContaining({
              data: expect.arrayContaining([
                expect.objectContaining({
                  Metadata: complexMetadata,
                }),
              ]),
            }),
          }),
        }),
        req,
      );
    });
  });
});
