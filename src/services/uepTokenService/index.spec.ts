import { Request, Response } from 'express';
import { getUEPToken } from './index';
import { getUserInfoWithValidation } from 'services/authService';
import { getIcaData } from 'services/icaService';
import uepRequest from 'services/uepRequest';
import * as sessionUtils from 'utils/session';
import { formatDate, getUepGenderId, santizeFullName, normalizeUAEMobile } from 'utils/uep/helper';

jest.mock('services/authService');
jest.mock('services/icaService');
jest.mock('services/uepRequest');
jest.mock('utils/session');
jest.mock('utils/uep/helper');
jest.mock('config/environment/service', () => ({
  projectName: 'test-project',
  uep: {
    v1: {
      createUpdateUser: '/api/v1/user',
    },
  },
  log: {
    level: 'info',
  },
  smartpass: {
    host: {
      private: 'https://test-smartpass.com',
    },
    endpoints: {
      userInfoEndpoint: '/api/user/info',
    },
  },
  enc12x12: {
    ica: {
      getPersonProfile: '/api/person/profile',
    },
  },
}));

describe('uepTokenService', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockGetUserInfoWithValidation: jest.MockedFunction<typeof getUserInfoWithValidation>;
  let mockGetIcaData: jest.MockedFunction<typeof getIcaData>;
  let mockUepRequest: jest.MockedFunction<typeof uepRequest>;

  beforeEach(() => {
    mockRequest = {
      header: jest.fn(),
      log: {
        error: jest.fn(),
        info: jest.fn(),
      },
    } as any;
    mockResponse = {} as Response;

    mockGetUserInfoWithValidation = getUserInfoWithValidation as jest.MockedFunction<typeof getUserInfoWithValidation>;
    mockGetIcaData = getIcaData as jest.MockedFunction<typeof getIcaData>;
    mockUepRequest = uepRequest as jest.MockedFunction<typeof uepRequest>;

    // Mock session utility functions
    (sessionUtils.getLoggedInUserUuid as jest.Mock).mockReturnValue('test-uuid');
    (sessionUtils.getLoggedInUserNationalityEn as jest.Mock).mockReturnValue('ARE');
    (sessionUtils.getLoggedInUserFirstNameAr as jest.Mock).mockReturnValue('أحمد');
    (sessionUtils.getLoggedInUserFirstNameEn as jest.Mock).mockReturnValue('Ahmed');
    (sessionUtils.getLoggedInUserLastNameAr as jest.Mock).mockReturnValue('محمد');
    (sessionUtils.getLoggedInUserLastNameEn as jest.Mock).mockReturnValue('Mohammed');
    (sessionUtils.getLoggedInUserFullNameAR as jest.Mock).mockReturnValue('أحمد محمد');
    (sessionUtils.getLoggedInUserFullNameEN as jest.Mock).mockReturnValue('Ahmed Mohammed');
    (sessionUtils.getLoggedInUserEmail as jest.Mock).mockReturnValue('test@example.com');
    (sessionUtils.getLoggedInUserPhone as jest.Mock).mockReturnValue('+971501234567');
    (sessionUtils.getLoggedInUserId as jest.Mock).mockReturnValue('784123456789012');
    (sessionUtils.getLoggedInUserDob as jest.Mock).mockReturnValue('1990-01-01');
    (sessionUtils.getLoggedInUserGender as jest.Mock).mockReturnValue('male');
    (sessionUtils.getLoggedInUnifiedId as jest.Mock).mockImplementation((sessionObj) => sessionObj.unifiedID);
    (santizeFullName as jest.Mock).mockImplementation((str) => str.replace(/,+/g, ' ').trim());
    (formatDate as jest.Mock).mockImplementation((date) => date);
    (getUepGenderId as jest.Mock).mockReturnValue(1);
    (normalizeUAEMobile as jest.Mock).mockImplementation((str) => str);
    jest.clearAllMocks();
  });

  it('should throw error when access token is missing', async () => {
    (mockRequest.header as jest.Mock).mockReturnValue(undefined);

    await expect(getUEPToken(mockRequest as Request, mockResponse as Response)).rejects.toThrow(
      'Access denied. No token provided',
    );
  });

  it('should throw error when third party token is missing', async () => {
    (mockRequest.header as jest.Mock).mockReturnValueOnce('Bearer token').mockReturnValueOnce(undefined);

    await expect(getUEPToken(mockRequest as Request, mockResponse as Response)).rejects.toThrow(
      'Access denied. No token provided',
    );
  });

  it('should throw error when uuid is not found', async () => {
    (mockRequest.header as jest.Mock).mockReturnValueOnce('Bearer token').mockReturnValueOnce('third-party-token');

    mockGetUserInfoWithValidation.mockResolvedValue({});
    (sessionUtils.getLoggedInUserUuid as jest.Mock).mockReturnValue(null);

    await expect(getUEPToken(mockRequest as Request, mockResponse as Response)).rejects.toThrow(
      'Access denied. Invalid Token',
    );
  });

  it('should throw error when nationality is not ARE', async () => {
    (mockRequest.header as jest.Mock).mockReturnValueOnce('Bearer token').mockReturnValueOnce('third-party-token');

    mockGetUserInfoWithValidation.mockResolvedValue({});
    (sessionUtils.getLoggedInUserNationalityEn as jest.Mock).mockReturnValue('USA');

    await expect(getUEPToken(mockRequest as Request, mockResponse as Response)).rejects.toThrow(
      'Access denied. Only Applicable for Emiratis',
    );
  });

  it('should successfully create UEP token with ICA data', async () => {
    const mockSession = { uuid: 'test-uuid' };
    const mockIcaResponse = {
      unifiedNumber: 123456789,
      personName: {
        firstNameArabic: 'أحمد',
        firstNameEnglish: 'Ahmed',
        secondNameArabic: 'محمد',
        secondNameEnglish: 'Mohammed',
        fullArabicName: 'أحمد محمد',
        fullEnglishName: 'Ahmed Mohammed',
      },
      dateOfBirth: '1990-01-01',
      passport: {
        number: 'A1234567',
        expiryDate: '2030-01-01',
        issuDate: '2020-01-01',
      },
      familyBookNumber: 'FB123456',
    };
    const mockUepResponse = { token: 'uep-token', success: true };

    (mockRequest.header as jest.Mock)
      .mockReturnValueOnce('Bearer access-token')
      .mockReturnValueOnce('third-party-token');

    mockGetUserInfoWithValidation.mockResolvedValue(mockSession);
    mockGetIcaData.mockResolvedValue({
      icaResponse: mockIcaResponse,
      icaTransformedResponse: {},
      icaError: null,
    });
    mockUepRequest.mockResolvedValue(mockUepResponse);

    const result = await getUEPToken(mockRequest as Request, mockResponse as Response);

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: '/api/v1/user',
      method: 'POST',
      req: mockRequest,
      formData: expect.objectContaining({
        uuid: 'test-uuid',
        unifiedNumber: 123456789,
        firstNameAr: 'أحمد',
        firstNameEn: 'Ahmed',
        nationalityId: 101070,
        passportNumber: 'A1234567',
        familyBookId: 'FB123456',
        genderId: 1,
        secoundNameAr: 'محمد',
        secoundNameEn: 'Mohammed',
      }),
    });

    expect(result).toEqual({
      response: mockUepResponse,
      accessToken: 'Bearer access-token',
    });
  });

  it('should handle missing ICA data gracefully', async () => {
    const mockSession = {
      'Card Expiry Date': '15/12/2016',
      'Date Of Birth': '29/12/1994',
      'First Name AR': 'على يوسف',
      'First Name EN': 'ALI ALHAMMADI',
      'Full Name AR': 'على يوسف',
      'Full Name EN': 'ALI ALHAMMADI',
      Gender: 'Male',
      isLongSession: false,
      profileType: '',
      unifiedID: 760751,
      'Home Address City Description EN': '',
      'Home Address Emirate Description EN': 'Dubai',
      'Home Address PO Box': '73000',
      IDN: '784196137318257',
      'Last Name AR': 'كيني',
      'Last Name EN': 'Kenny',
      'Marital Status': 'Single',
      Mobile: '971521872761',
      'Nationality EN': 'ARE',
      Type: 'SOP3',
      OriginalType: 'SOP3',
      'User Email': 'ramadantaha504@gmail.com',
      'User Unique Identifier': '66315995-3ABD-C28F-929E-46E9E4B5A698',
      passportNumber: '',
      provider: 'uaepass',
    };
    const mockUepResponse = { token: 'uep-token', success: true };

    (mockRequest.header as jest.Mock)
      .mockReturnValueOnce('Bearer access-token')
      .mockReturnValueOnce('third-party-token');

    mockGetUserInfoWithValidation.mockResolvedValue(mockSession);
    mockGetIcaData.mockResolvedValue({
      icaResponse: null,
      icaTransformedResponse: null,
      icaError: { req: mockRequest as Request, res: mockResponse as Response, code: 404, message: 'Not found' },
    });
    mockUepRequest.mockResolvedValue(mockUepResponse);

    const result = await getUEPToken(mockRequest as Request, mockResponse as Response);

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: '/api/v1/user',
      method: 'POST',
      req: mockRequest,
      formData: expect.objectContaining({
        uuid: 'test-uuid',
        dateOfBirth: '1990-01-01',
        email: 'test@example.com',
        emiratesID: '784123456789012',
        unifiedNumber: 760751,
        secoundNameAr: 'محمد',
        secoundNameEn: 'Mohammed',
        firstNameAr: 'أحمد',
        firstNameEn: 'Ahmed',
        fullNameAr: 'أحمد محمد',
        fullNameEn: 'Ahmed Mohammed',
        passportNumber: '',
        familyBookId: '',
        passportExpiryDate: '',
        passportIssueDate: '',
        nationalityId: 101070,
        genderId: 1,
      }),
    });

    expect(result).toEqual({
      response: mockUepResponse,
      accessToken: 'Bearer access-token',
    });
  });

  it('should log and rethrow errors', async () => {
    const mockError = new Error('Test error');

    (mockRequest.header as jest.Mock).mockReturnValueOnce('Bearer token').mockReturnValueOnce('third-party-token');

    mockGetUserInfoWithValidation.mockRejectedValue(mockError);

    await expect(getUEPToken(mockRequest as Request, mockResponse as Response)).rejects.toThrow('Test error');

    expect(mockRequest.log?.error).toHaveBeenCalledWith('getUEPToken: Access denied', { err: mockError });
    expect(mockRequest.log?.info).toHaveBeenCalledWith('getUEPToken: error response', mockError);
  });
});
