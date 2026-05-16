import uepRequest from './index';
import request from 'services/tammRequest';
import serviceConfig from '../../config/environment/service';
import httpMocks from 'node-mocks-http';
import FormData from 'form-data';
import { RequestMock } from 'utils/types';

jest.mock('services/tammRequest');

describe('/uep/services/uepRequest', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  const requestMock = request as jest.Mock;

  beforeEach(() => {
    req = httpMocks.createRequest({
      headers: {
        osuid: 'lowercase-osuid',
        'accept-language': 'en-US',
      },
    });
    jest.clearAllMocks();
  });

  it('should send a GET request with headers and params', async () => {
    const endpoint = '/test';
    const method = 'GET';
    const params = { key: 'value' };

    await uepRequest({ endpoint, method, req, params });

    expect(requestMock).toHaveBeenCalledWith(
      expect.objectContaining({
        url: `${serviceConfig.uep.baseUrl}${endpoint}`,
        method: 'GET',
        params,
        headers: expect.objectContaining({
          OSUID: 'lowercase-osuid',
          'Accept-Language': 'en-US',
        }),
      }),
      req,
    );
  });

  it('should send a POST request with formData', async () => {
    const endpoint = '/upload';
    const method = 'POST';
    const formData = new FormData();
    formData.append('file', Buffer.from('test'), 'test.txt');

    await uepRequest({ endpoint, method, req, formData });

    expect(requestMock).toHaveBeenCalledWith(
      expect.objectContaining({
        method: 'POST',
        data: formData,
      }),
      req,
    );
  });

  it('should send a PUT request with formData', async () => {
    const endpoint = '/update';
    const method = 'PUT';
    const formData = { key: 'value' };

    await uepRequest({ endpoint, method, req, formData });

    expect(requestMock).toHaveBeenCalledWith(
      expect.objectContaining({
        method: 'PUT',
        data: formData,
      }),
      req,
    );
  });

  it('should handle returnAsBuffer = true', async () => {
    const endpoint = '/buffer';
    const method = 'GET';
    const responseData = 'test buffer data';

    const mockResponse = { data: responseData };
    requestMock.mockResolvedValueOnce(mockResponse);

    const result = await uepRequest({ endpoint, method, req, returnAsBuffer: true });

    expect(result).toEqual(Buffer.from(responseData));
    expect(requestMock).toHaveBeenCalledWith(
      expect.objectContaining({
        responseType: 'arraybuffer',
      }),
      req,
    );
  });

  it('should fallback to default Accept-Language if not set in headers', async () => {
    req = httpMocks.createRequest({
      headers: {
        osuid: 'lowercase-osuid',
      },
    });

    const endpoint = '/test';
    const method = 'GET';

    await uepRequest({ endpoint, method, req });

    expect(requestMock).toHaveBeenCalledWith(
      expect.objectContaining({
        headers: expect.objectContaining({
          'Accept-Language': 'en',
        }),
      }),
      req,
    );
  });

  it('should use capital OSUID if lowercase is not provided', async () => {
    req = httpMocks.createRequest({
      headers: {
        OSUID: 'Capital-OSUID',
      },
    });

    const endpoint = '/test';
    const method = 'GET';

    await uepRequest({ endpoint, method, req });

    expect(requestMock).toHaveBeenCalledWith(
      expect.objectContaining({
        headers: expect.objectContaining({
          OSUID: 'Capital-OSUID',
        }),
      }),
      req,
    );
  });

  it('should include additional headers if passed', async () => {
    const endpoint = '/headers';
    const method = 'GET';
    const customHeaders = {
      Authorization: 'Bearer token',
    };

    await uepRequest({ endpoint, method, req, headers: customHeaders });

    expect(requestMock).toHaveBeenCalledWith(
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer token',
        }),
      }),
      req,
    );
  });

  it('should include the correct URL when endpoint contains "/undefined"', async () => {
    const endpoint = '/gateway/TammJourneyUep/2.0/documentAndMediaManagement/upload/undefined';
    const method = 'POST';
    const formData = new FormData();
    formData.append('file', Buffer.from('mockBase64Data'), 'mockFile.pdf');

    await uepRequest({ endpoint, method, req, formData });

    expect(requestMock).toHaveBeenCalledWith(
      expect.objectContaining({
        url: `${serviceConfig.uep.baseUrl}${endpoint}`,
        method: 'POST',
        data: formData,
      }),
      req,
    );
  });

  it('should return a buffer when returnAsBuffer is true', async () => {
    const endpoint = '/buffer';
    const method = 'GET';
    const responseData = 'test buffer data';

    const mockResponse = { data: responseData };
    requestMock.mockResolvedValueOnce(mockResponse);

    const result = await uepRequest({ endpoint, method, req, returnAsBuffer: true });

    expect(result).toEqual(Buffer.from(responseData));
    expect(requestMock).toHaveBeenCalledWith(
      expect.objectContaining({
        responseType: 'arraybuffer',
      }),
      req,
    );
  });

  it('should handle error with single validation error in English', async () => {
    const endpoint = '/error';
    const method = 'GET';

    req = httpMocks.createRequest({
      headers: {
        'accept-language': 'en',
      },
      log: {
        error: jest.fn(),
      },
    });

    const mockError = {
      response: {
        status: 400,
        data: {
          error: {
            detail: {
              errors: [
                {
                  descriptionEn: 'English error message',
                  descriptionAr: 'Arabic error message',
                  validationErrors: ['field1', 'field2'],
                },
              ],
            },
          },
        },
      },
    };

    requestMock.mockRejectedValueOnce(mockError);

    await expect(uepRequest({ endpoint, method, req })).rejects.toEqual({
      status: 400,
      message: 'English error message',
      error: 'English error message',
      validationErrors: ['field1', 'field2'],
    });
  });

  it('should handle error with single validation error in Arabic', async () => {
    const endpoint = '/error';
    const method = 'GET';

    req = httpMocks.createRequest({
      headers: {
        'accept-language': 'ar',
      },
      log: {
        error: jest.fn(),
      },
    });

    const mockError = {
      response: {
        status: 400,
        data: {
          error: {
            detail: {
              errors: [
                {
                  descriptionEn: 'English error message',
                  descriptionAr: 'Arabic error message',
                  validationErrors: ['field1', 'field2'],
                },
              ],
            },
          },
        },
      },
    };

    requestMock.mockRejectedValueOnce(mockError);

    await expect(uepRequest({ endpoint, method, req })).rejects.toEqual({
      status: 400,
      message: 'Arabic error message',
      error: 'Arabic error message',
      validationErrors: ['field1', 'field2'],
    });
  });

  it('should handle error with multiple errors', async () => {
    const endpoint = '/error';
    const method = 'GET';

    req = httpMocks.createRequest({
      headers: {
        'accept-language': 'en',
      },
      log: {
        error: jest.fn(),
      },
    });

    const mockError = {
      response: {
        status: 500,
        data: 'Multiple errors occurred',
      },
    };

    requestMock.mockRejectedValueOnce(mockError);

    await expect(uepRequest({ endpoint, method, req })).rejects.toEqual({
      status: 500,
      message: 'Multiple errors occurred',
      error: 'Internal Server Error',
      validationErrors: null,
    });
  });

  it('should handle error without response status', async () => {
    const endpoint = '/error';
    const method = 'GET';

    req = httpMocks.createRequest({
      log: {
        error: jest.fn(),
      },
    });

    const mockError = {
      message: 'Network error',
    };

    requestMock.mockRejectedValueOnce(mockError);

    await expect(uepRequest({ endpoint, method, req })).rejects.toEqual({
      status: 500,
      message: undefined,
      error: 'Internal Server Error',
      validationErrors: null,
    });
  });

  it('should handle request without headers', async () => {
    const endpoint = '/test';
    const method = 'GET';

    req = httpMocks.createRequest({
      headers: undefined,
    });

    await uepRequest({ endpoint, method, req });

    expect(requestMock).toHaveBeenCalledWith(
      expect.objectContaining({
        headers: expect.objectContaining({
          'Accept-Language': 'en',
        }),
      }),
      req,
    );
  });

  it('should handle response with nested data structure', async () => {
    const endpoint = '/nested';
    const method = 'GET';
    const nestedData = { user: { id: 1, name: 'John' } };

    const mockResponse = { data: { data: nestedData } };
    requestMock.mockResolvedValueOnce(mockResponse);

    const result = await uepRequest({ endpoint, method, req });

    expect(result).toEqual(nestedData);
  });

  it('should handle response with direct data', async () => {
    const endpoint = '/direct';
    const method = 'GET';
    const directData = { id: 1, name: 'John' };

    const mockResponse = { data: directData };
    requestMock.mockResolvedValueOnce(mockResponse);

    const result = await uepRequest({ endpoint, method, req });

    expect(result).toEqual(directData);
  });

  it('should handle DELETE method', async () => {
    const endpoint = '/delete';
    const method = 'DELETE';

    await uepRequest({ endpoint, method, req });

    expect(requestMock).toHaveBeenCalledWith(
      expect.objectContaining({
        method: 'DELETE',
      }),
      req,
    );
  });

  it('should handle POST method without formData', async () => {
    const endpoint = '/post';
    const method = 'POST';

    req.body = { name: 'John', age: 30 };

    await uepRequest({ endpoint, method, req });

    expect(requestMock).toHaveBeenCalledWith(
      expect.objectContaining({
        method: 'POST',
        data: { name: 'John', age: 30 },
      }),
      req,
    );
  });
});
