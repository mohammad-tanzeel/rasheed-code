import updateSkills from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('updateSkills controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({
      method: 'PUT',
      body: {
        skills: ['JavaScript', 'TypeScript', 'React'],
      },
    });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and success response when uepRequest resolves', async () => {
    const mockApiResponse = { success: true };
    (uepRequest as jest.Mock).mockResolvedValue(mockApiResponse);

    await updateSkills(req, res);

    const data = res._getJSONData();

    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: mockApiResponse,
    });

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.updateSkills,
      method: 'PUT',
      req,
      formData: { ...req.body },
    });
  });

  it('should call handleUEPRequestError when uepRequest throws', async () => {
    const error = new Error('UEP Request Failed');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await updateSkills(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
