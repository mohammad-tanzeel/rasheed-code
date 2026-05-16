import request from 'services/tammRequest';
import { retrieveUepDocumentFromWb } from './index';
import { RequestMock } from 'utils/types';
import httpMocks from 'node-mocks-http';

jest.mock('axios');
jest.mock('services/tammRequest');
jest.mock('file-type');

describe('services/document retrieveDocumentFromWb', () => {
  let mockRequest = request as jest.Mock;
  let req: httpMocks.MockRequest<RequestMock>;

  beforeEach(() => {
    req = httpMocks.createRequest();
    // Mock req.log.info to prevent errors
    req.log = { info: jest.fn() } as any;
    mockRequest.mockClear();
  });

  it('retrieveDocument should return success', async () => {
    mockRequest.mockImplementationOnce(() => Promise.resolve({ data: Buffer.from('file buffer') }));
    const result = await retrieveUepDocumentFromWb(req, 'testFileName', true);
    expect(result).toEqual('ZmlsZSBidWZmZXI=');
  });

  it('should return raw data', async () => {
    mockRequest.mockImplementationOnce(() => Promise.resolve({ data: 'file buffer' }));
    const response = await retrieveUepDocumentFromWb(req, 'testFileName', false);
    const testname = 'file buffer';
    expect(response).toEqual(testname);
  });

  it('retrieveDocument should return null', async () => {
    mockRequest.mockImplementationOnce(() => Promise.reject());
    const response = await retrieveUepDocumentFromWb(req, 'asd');
    expect(response).toBe(null);
  });
});
