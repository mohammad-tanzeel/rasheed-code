import CreateCustomError from 'mocks/customError';
import httpMocks from 'node-mocks-http';
import { RequestMock, ResponseMock } from 'utils/types';
import { createErrorResponse } from '@tamm/response/server';
import { handleUEPRequestError } from '.';
jest.mock('@tamm/response/server');

describe('errorHandling', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;

  beforeEach(() => {
    req = httpMocks.createRequest({});
    res = httpMocks.createResponse();
  });

  it('should handle CreateCustomError', async () => {
    const err = new CreateCustomError({ status: 400, message: 'Bad Request', errorMessage: 'Invalid input' });

    await handleUEPRequestError(err, req, res);

    expect(createErrorResponse).toHaveBeenCalledWith(req, res, 400, 'Bad Request', err);
  });

  it('should handle unknown error types with 500 status', async () => {
    const unknownError = new Error('Something went wrong');

    await handleUEPRequestError(unknownError, req, res);

    expect(createErrorResponse).toHaveBeenCalledWith(req, res, 500, 'Internal server error', unknownError);
  });

  it('should handle null error', async () => {
    await handleUEPRequestError(null, req, res);

    expect(createErrorResponse).toHaveBeenCalledWith(req, res, 500, 'Internal server error', {});
  });

  it('should handle undefined error', async () => {
    await handleUEPRequestError(undefined, req, res);

    expect(createErrorResponse).toHaveBeenCalledWith(req, res, 500, 'Internal server error', {});
  });

  it('should handle string error', async () => {
    const stringError = 'String error message';

    await handleUEPRequestError(stringError, req, res);

    expect(createErrorResponse).toHaveBeenCalledWith(req, res, 500, 'Internal server error', stringError);
  });

  it('should handle object error without status', async () => {
    const objectError = { message: 'Object error', code: 'ERR001' };

    await handleUEPRequestError(objectError, req, res);

    expect(createErrorResponse).toHaveBeenCalledWith(req, res, 500, 'Internal server error', objectError);
  });
});
