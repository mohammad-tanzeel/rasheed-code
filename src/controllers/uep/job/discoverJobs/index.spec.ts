import discoverJobs from './index';
import httpMocks from 'node-mocks-http';
import { RequestMock, ResponseMock } from 'utils/types';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  createErrorResponse: jest.fn(),
  handleUEPRequestError: jest.fn(),
}));

describe('discoverJobs', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;
  let mockResponse: any;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'POST',
      body: {
        pageNumber: 1,
        sortBy: 'jobTitleEn',
        sortType: 'asc',
        filters: {
          location: [100325],
        },
      },
      headers: {
        OSUID: 'test-osuid',
      },
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
    mockResponse = {
      items: [
        {
          jobSSKey: '49698ca9-7a9c-4d80-a1e9-b8ce859b614a',
          vacancyCode: 'JP25000105',
          jobTitle: {
            en: 'Software Engineer - Junior 1',
            ar: 'مهندس برمجيات',
          },
          vacancyType: {
            id: 1502,
            en: 'Job',
            ar: 'وظيفة',
          },
          jobType: {
            id: 100732,
            en: 'Full time',
            ar: 'دوام كامل',
          },
          entity: {
            id: 101202,
            en: 'Tamkeen',
            ar: 'تمكين',
          },
          preferredEntity: {
            en: 'Tamkeen',
            ar: 'تمكين',
          },
          entityLogoSSKey: '',
          entitySector: {
            id: 1404,
            en: 'Private company - Abu Dhabi Emirate',
            ar: 'شركة قطاع خاص - إمارة أبوظبي',
          },
          jobCities: {
            en: ' Abu Dhabi Emirate , Abu Dhabi',
            ar: ' إمارة أبوظبي , أبو ظبي',
          },
          overallMatchingScore: 0,
          careerLevel: {
            id: 100992,
            en: 'Mid Career',
            ar: 'متوسط الخبرة',
          },
          workMode: {
            id: 100722,
            en: 'Hybrid',
            ar: 'مزيج من العمل عن بعد والعمل بالموقع',
          },
          salaryRange: {
            id: 100971,
            en: '15,000-19,999',
            ar: '15,000-19,999',
          },
          jobIndustry: {
            en: ' Education',
            ar: ' التعليم',
          },
          nomination: {
            nominationId: 0,
            nominationSSKey: '',
            nominationDate: '1900-01-01T00:00:00',
          },
          nominationStatus: {
            id: 0,
            en: '',
            ar: '',
          },
          salaryConfidentiality: {
            id: 100685,
            en: 'Show for job seekers',
            ar: 'إظهار للباحثين عن عمل',
          },
          peopleOfDetermination: {
            id: 100658,
            en: 'Not allowed',
            ar: 'غير مسموح',
          },
        },
      ],
      total: 1,
    };
  });

  it('should call uepRequest with correct payload and return success', async () => {
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await discoverJobs(req, res);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.discoverJobs,
      method: 'POST',
      req,
      formData: {
        pageNumber: 1,
        sortBy: 'jobTitleEn',
        sortType: 'asc',
        filters: {
          location: [100325],
        },
      },
    });

    const data = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(data).toMatchSnapshot();
  });

  it('should default pageNumber to 1 if not provided', async () => {
    req.body = { search: 'designer' };
    (uepRequest as jest.Mock).mockResolvedValue(mockResponse);

    await discoverJobs(req, res);

    expect(uepRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        formData: expect.objectContaining({ pageNumber: 1 }),
      }),
    );

    const data = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(data).toMatchSnapshot();
  });

  it('should handle unexpected errors', async () => {
    const mockError = new Error('Service failure');
    (uepRequest as jest.Mock).mockRejectedValue(mockError);

    await discoverJobs(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(mockError, req, res);
  });
});
