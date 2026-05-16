import httpMocks from 'node-mocks-http';

import { createFailResponse } from '@tamm/response/server';
import { notFoundController } from 'controllers/notfound';
import { RequestMock, ResponseMock } from 'utils/types';

jest.mock('@tamm/response/server');
jest.mock('@tamm/camunda-client');

describe('notFoundController', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;

  beforeEach(() => {
    req = httpMocks.createRequest();
    res = httpMocks.createResponse();
  });

  it(`should call createFailResponse() with 404 status code`, () => {
    const status = 404;

    notFoundController(req, res);

    expect(createFailResponse).toHaveBeenCalledWith(req, res, status, 'Not Found');
  });
});
