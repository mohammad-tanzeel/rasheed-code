import httpMocks from 'node-mocks-http';
import { getIcaData } from './index';
import { sessionMock } from 'mocks/session';
import { getLoggedInUserId } from '../../utils/session';
import { icaResponseMock } from 'mocks/icaResponse';
import uepRequest from 'services/uepRequest';
import transformIcaResponse from 'utils/transformIcaResponse';
import {
  transformIcaDob,
  transformIcaLocalAddress,
  transformIcaNames,
  transformIcaPassport,
} from 'utils/helpers/transformIcaProperties';

// Mock all dependencies
jest.mock('services/uepRequest');
jest.mock('utils/session');
jest.mock('utils/transformIcaResponse');
jest.mock('utils/helpers/transformIcaProperties', () => ({
  transformIcaDob: jest.fn(),
  transformIcaLocalAddress: jest.fn(),
  transformIcaNames: jest.fn(),
  transformIcaPassport: jest.fn(),
}));

describe('icaService', () => {
  let req: httpMocks.MockRequest<any>;
  let res: httpMocks.MockResponse<any>;
  const mockUepRequest = uepRequest as jest.MockedFunction<typeof uepRequest>;
  const mockGetLoggedInUserId = getLoggedInUserId as jest.MockedFunction<typeof getLoggedInUserId>;

  beforeEach(() => {
    req = httpMocks.createRequest();
    req = {
      ...req,
      log: {
        error: jest.fn(),
        info: jest.fn(),
      },
    };
    res = httpMocks.createResponse();
    jest.clearAllMocks();

    // Default mock implementations
    mockGetLoggedInUserId.mockReturnValue('784199034551858');
    mockUepRequest.mockResolvedValue({ status: 'success', data: icaResponseMock });
    (transformIcaResponse as jest.Mock).mockImplementation((data) => data);
    (transformIcaPassport as jest.Mock).mockImplementation((data) => data);
    (transformIcaDob as jest.Mock).mockImplementation((data) => data);
    (transformIcaNames as jest.Mock).mockImplementation((data) => data);
    (transformIcaLocalAddress as jest.Mock).mockImplementation((data) => data);
  });

  it('should return error when Session cannot be null', async () => {
    const result = await getIcaData(null, req, res);

    expect(result).toEqual({
      icaResponse: null,
      icaTransformedResponse: null,
      icaError: {
        req,
        res,
        code: 400,
        message: 'ICA Error: Session cannot be null',
      },
    });
  });

  it('should make API request with correct parameters', async () => {
    await getIcaData(sessionMock, req, res);

    expect(mockUepRequest).toHaveBeenCalledWith({
      endpoint: expect.any(String),
      method: 'POST',
      req,
      formData: { identityCardNumber: '784199034551858' },
    });
  });

  it('should return error when API response has status "error"', async () => {
    const errorResponse = {
      status: 'error',
      error: {
        errorDescriptionEn: 'Invalid IDN',
        errorDescriptionAr: 'رقم الهوية غير صالح',
      },
    };
    mockUepRequest.mockResolvedValue(errorResponse);

    const result = await getIcaData(sessionMock, req, res);

    expect(result).toEqual({
      icaResponse: null,
      icaTransformedResponse: null,
      icaError: {
        req,
        res,
        code: 400,
        message: 'ICA Error: Invalid IDN',
      },
    });
  });

  it('should handle API call failure', async () => {
    const error = new Error('Network error');
    mockUepRequest.mockRejectedValue(error);

    const result = await getIcaData(sessionMock, req, res);

    expect(result).toEqual({
      icaResponse: null,
      icaTransformedResponse: null,
      icaError: {
        req,
        res,
        code: 400,
        message: 'ICA Error: Network error',
      },
    });
  });

  it('should use Arabic error message when English is not available', async () => {
    const errorResponse = {
      status: 'error',
      error: {
        errorDescriptionAr: 'رقم الهوية غير صالح',
      },
    };
    mockUepRequest.mockResolvedValue(errorResponse);

    const result = await getIcaData(sessionMock, req, res);

    expect(result.icaError?.message).toContain('رقم الهوية غير صالح');
  });

  it('should return empty transformed response for success with no data', async () => {
    mockUepRequest.mockResolvedValue({ status: 'success' });

    const result = await getIcaData(sessionMock, req, res);

    expect(result).toEqual({
      icaResponse: { status: 'success' },
      icaTransformedResponse: {
        dateOfBirth: null,
        localAddress: null,
        names: null,
        passport: null,
      },
      icaError: null,
    });
  });

  it('should transform passport data when available', async () => {
    const responseWithPassport = {
      status: 'success',
      passport: {
        number: 'A1234567',
        expiryDate: '2030-01-01',
        issuDate: '2020-01-01',
      },
    };
    const transformedPassport = { number: 'A1234567', expDate: '2030-01-01' };

    mockUepRequest.mockResolvedValue(responseWithPassport);
    (transformIcaPassport as jest.Mock).mockReturnValue(transformedPassport);

    const result = await getIcaData(sessionMock, req, res);

    expect(transformIcaPassport).toHaveBeenCalledWith(responseWithPassport.passport);
    expect(result.icaTransformedResponse?.passport).toEqual(transformedPassport);
  });

  it('should transform date of birth when available', async () => {
    const responseWithDob = {
      status: 'success',
      dateOfBirth: '1990-01-01T00:00:00',
    };
    const transformedDob = '1990-01-01';

    mockUepRequest.mockResolvedValue(responseWithDob);
    (transformIcaDob as jest.Mock).mockReturnValue(transformedDob);

    const result = await getIcaData(sessionMock, req, res);

    expect(transformIcaDob).toHaveBeenCalledWith(responseWithDob.dateOfBirth);
    expect(result.icaTransformedResponse?.dateOfBirth).toEqual(transformedDob);
  });

  it('should transform local address when available', async () => {
    const responseWithAddress = {
      status: 'success',
      addresses: {
        address: {
          localAddress: {
            emirate: { id: 1, arDesc: 'أبو ظبي', enDesc: 'Abu Dhabi' },
            city: { id: 1, arDesc: 'أبو ظبي', enDesc: 'Abu Dhabi' },
          },
        },
      },
    };
    const transformedAddress = { emirate: 'Abu Dhabi', city: 'Abu Dhabi' };

    mockUepRequest.mockResolvedValue(responseWithAddress);
    (transformIcaLocalAddress as jest.Mock).mockReturnValue(transformedAddress);

    const result = await getIcaData(sessionMock, req, res);

    expect(transformIcaLocalAddress).toHaveBeenCalledWith(responseWithAddress.addresses.address.localAddress);
    expect(result.icaTransformedResponse?.localAddress).toEqual(transformedAddress);
  });

  it('should transform person names when available', async () => {
    const responseWithNames = {
      status: 'success',
      personName: {
        firstNameArabic: 'أحمد',
        firstNameEnglish: 'Ahmed',
        familyNameArabic: 'محمد',
        familyNameEnglish: 'Mohammed',
      },
    };
    const transformedNames = {
      firstNameAr: 'أحمد',
      firstNameEn: 'Ahmed',
      lastNameAr: 'محمد',
      lastNameEn: 'Mohammed',
    };

    mockUepRequest.mockResolvedValue(responseWithNames);
    (transformIcaNames as jest.Mock).mockReturnValue(transformedNames);

    const result = await getIcaData(sessionMock, req, res);

    expect(transformIcaNames).toHaveBeenCalledWith(responseWithNames.personName);
    expect(result.icaTransformedResponse?.names).toEqual(transformedNames);
  });

  it('should handle error with only message property', async () => {
    const error = new Error('Generic error message');
    mockUepRequest.mockRejectedValue(error);

    const result = await getIcaData(sessionMock, req, res);

    expect(result.icaError?.message).toBe('ICA Error: Generic error message');
  });

  it('should handle error with no message properties', async () => {
    const errorResponse = {
      status: 'error',
      error: {},
    };
    mockUepRequest.mockResolvedValue(errorResponse);

    const result = await getIcaData(sessionMock, req, res);

    expect(result.icaError?.message).toBe('ICA Error: ICA call went wrong.');
  });

  it('should handle complete ICA response with all data fields', async () => {
    const completeResponse = {
      status: 'success',
      passport: { number: 'A1234567' },
      dateOfBirth: '1990-01-01T00:00:00',
      addresses: {
        address: {
          localAddress: { emirate: { enDesc: 'Dubai' } },
        },
      },
      personName: { firstNameEnglish: 'John' },
    };

    mockUepRequest.mockResolvedValue(completeResponse);
    (transformIcaPassport as jest.Mock).mockReturnValue({ number: 'A1234567' });
    (transformIcaDob as jest.Mock).mockReturnValue('1990-01-01');
    (transformIcaLocalAddress as jest.Mock).mockReturnValue({ emirate: 'Dubai' });
    (transformIcaNames as jest.Mock).mockReturnValue({ firstNameEn: 'John' });

    const result = await getIcaData(sessionMock, req, res);

    expect(result.icaTransformedResponse).toEqual({
      passport: { number: 'A1234567' },
      dateOfBirth: '1990-01-01',
      localAddress: { emirate: 'Dubai' },
      names: { firstNameEn: 'John' },
    });
  });
});
