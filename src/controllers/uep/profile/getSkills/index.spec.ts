import getSkills from './index';
import httpMocks from 'node-mocks-http';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));

describe('getSkills controller', () => {
  let req: ReturnType<typeof httpMocks.createRequest>;
  let res: ReturnType<typeof httpMocks.createResponse>;

  beforeEach(() => {
    req = httpMocks.createRequest({ method: 'GET' });
    res = httpMocks.createResponse();
    jest.clearAllMocks();
  });

  it('should return 200 and skills data on success', async () => {
    const mockSkills = [{ skill: 'JavaScript' }, { skill: 'TypeScript' }];
    (uepRequest as jest.Mock).mockResolvedValue(mockSkills);

    await getSkills(req, res);

    const data = res._getJSONData();
    expect(res.statusCode).toBe(200);
    expect(data).toEqual({
      status: 'success',
      data: mockSkills,
    });
    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: config.uep.v1.profile.getSkills,
      method: 'GET',
      req,
    });
  });

  it('should handle errors correctly when uepRequest fails', async () => {
    const error = new Error('UEP error');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await getSkills(req, res);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
