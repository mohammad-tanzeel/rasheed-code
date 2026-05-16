import httpMocks from 'node-mocks-http';

import { createFailResponse } from '@tamm/response/server';
import { notFound } from 'routes/notfound';
import { RequestMock, ResponseMock } from 'utils/types';

jest.mock('@tamm/response/server');

describe('notFound', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;

  beforeEach(() => {
    req = httpMocks.createRequest();
    res = httpMocks.createResponse();
  });

  it(`should call createFailResponse() with 404 status code`, () => {
    const status = 404;

    notFound(req, res);

    expect(createFailResponse).toHaveBeenCalledWith(req, res, status, 'Not Found');
  });
});
