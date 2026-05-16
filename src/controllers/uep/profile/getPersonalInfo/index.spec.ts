import getPersonalInfo from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('getPersonalInfo Controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({ method: 'GET' });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and success response when uepRequest succeeds', async () => {
    const mockApiResponse = {
      emiratesId: '784198209303860',
      familyBookId: '123456',
      firstName: {
        en: 'AHMED',
        ar: 'احمد',
      },
      lastName: {
        en: '',
        ar: '',
      },
      fullName: {
        en: 'HAJI AHMED ABDULLA HASAN ALBLOOSHI',
        ar: 'حاجى احمد عبدالله حسن البلوشى',
      },
      yearsOfExperience: {
        id: 1304,
        en: '4',
        ar: '4',
      },
      latestJobTitle: {
        en: 'technical director',
        ar: 'المدير الفني / المديرة الفنية',
      },
      profileBuilderStatus: {
        personalStep: true,
        contactInfoStep: true,
        residenceInfoStep: true,
        educationStep: true,
        jobPreferenceStep: true,
        experienceStep: true,
        certificationStep: false,
        additionalInfoStep: true,
        languageInfoStep: true,
        recentJobTitle: true,
        skillsStep: true,
      },
      profileCompletionPercent: 89,
      dateOfBirth: '1974-12-29',
      personalPhoto: {
        fileId: '738096a3-358f-44fd-a3f0-0424eca402fd',
        fileSSKey: '738096a3-358f-44fd-a3f0-0424eca402fd',
        fileName: 'face_10.png',
        size: 221446,
      },
      genderId: 100001,
      gender: {
        en: 'Female',
        ar: 'أنثى',
      },
      aboutMe: '',
    };

    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);

    await getPersonalInfo(req, res);

    const data = res._getJSONData();

    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: mockApiResponse,
    });
    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.getPersonalInfo,
      method: 'GET',
      req,
    });
  });

  it('should handle errors by calling handleUEPRequestError', async () => {
    const error = new Error('Something went wrong');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await getPersonalInfo(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
