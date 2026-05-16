import httpMocks from 'node-mocks-http';

import { health } from 'routes/health';
import { RequestMock, ResponseMock } from 'utils/types';

jest.mock('@tamm/camunda-client');

const sleep = (x: number) => new Promise((resolve) => setTimeout(resolve, x));

describe('health', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;

  beforeEach(() => {
    req = httpMocks.createRequest();
    res = httpMocks.createResponse();

    res.json = jest.fn();
  });

  it(`should call res.send() with status object`, async () => {
    health(req, res);

    await sleep(100);

    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: 'OK',
      }),
    );
  });
});
