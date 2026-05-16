import httpMocks from 'node-mocks-http';
import { internalServerError } from './index';
import { createErrorResponse } from '@tamm/response/server';
import { RequestMock, ResponseMock } from 'utils/types';

jest.mock('@tamm/response/server');

describe('internalServerError', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;

  beforeEach(() => {
    req = httpMocks.createRequest();
    res = httpMocks.createResponse();
  });

  it(`should call createErrorResponse() with 500 status code and error`, () => {
    const error = 'test error';

    internalServerError(error, req, res);

    expect(createErrorResponse).toHaveBeenCalledWith(req, res, 500, 'Internal Server Error', error);
  });

  it(`should call createErrorResponse() with 500 status code and error null`, () => {
    internalServerError(null, req, res);

    expect(createErrorResponse).toHaveBeenCalledWith(req, res, 500, 'Internal Server Error', {});
  });
});
