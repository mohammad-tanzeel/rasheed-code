import { Request, Response } from 'express';
import upload from './';
import { createSuccessResponse } from '@tamm/response';
import { handleUEPRequestError } from 'services/errorHandling';
import { retrieveUepDocumentFromWb } from 'services/uepDocument';
import uepRequest from 'services/uepRequest';
import fileType from 'file-type';
import { DOCUMENT_TYPES } from 'constants/uep';

jest.mock('@tamm/response');
jest.mock('services/errorHandling');
jest.mock('services/uepDocument');
jest.mock('services/uepRequest');
jest.mock('file-type');

describe('upload controller', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;

  beforeEach(() => {
    req = {
      body: {
        fileId: 'file-123',
        fileName: 'passport.pdf',
        documentType: 'PASSPORT',
      },
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    // Mock valid document type
    (DOCUMENT_TYPES as any).PASSPORT = {
      fileId: 'doc-999',
      allowedFileTypes: ['pdf', 'jpg'],
    };

    jest.clearAllMocks();
  });

  it('should upload document successfully', async () => {
    const mockBase64 = Buffer.from('test content').toString('base64');
    (retrieveUepDocumentFromWb as jest.Mock).mockResolvedValue(mockBase64);
    (fileType.fromBuffer as jest.Mock).mockResolvedValue({ ext: 'pdf', mime: 'application/pdf' });
    (uepRequest as jest.Mock).mockResolvedValue({ success: true });

    await upload(req as Request, res as Response);

    expect(retrieveUepDocumentFromWb).toHaveBeenCalledWith(req, 'file-123', true);
    expect(fileType.fromBuffer).toHaveBeenCalled();
    expect(uepRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        method: 'POST',
        endpoint: expect.stringContaining('/doc-999'),
      }),
    );
    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, { success: true });
  });

  it('should handle missing fileId or fileName', async () => {
    req.body = { fileName: 'file.pdf' };

    await upload(req as Request, res as Response);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      expect.objectContaining({ code: 400, message: expect.stringMatching(/fileId.*fileName/) }),
      req,
      res,
    );
  });

  it('should handle missing base64 file', async () => {
    (retrieveUepDocumentFromWb as jest.Mock).mockResolvedValue(null);

    await upload(req as Request, res as Response);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      expect.objectContaining({ code: 400, message: 'File not found for provided fileId.' }),
      req,
      res,
    );
  });

  it('should handle undetectable file type', async () => {
    const mockBase64 = Buffer.from('test').toString('base64');
    (retrieveUepDocumentFromWb as jest.Mock).mockResolvedValue(mockBase64);
    (fileType.fromBuffer as jest.Mock).mockResolvedValue(undefined);

    await upload(req as Request, res as Response);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      expect.objectContaining({ code: 400, message: 'Unable to detect file type.' }),
      req,
      res,
    );
  });

  it('should handle disallowed file type', async () => {
    const mockBase64 = Buffer.from('test').toString('base64');
    (retrieveUepDocumentFromWb as jest.Mock).mockResolvedValue(mockBase64);
    (fileType.fromBuffer as jest.Mock).mockResolvedValue({ ext: 'exe', mime: 'application/octet-stream' });

    await upload(req as Request, res as Response);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      expect.objectContaining({
        code: 400,
        err: { ext: 'exe', mime: 'application/octet-stream' },
        message: 'File type  not allowed to be upload',
      }),
      req,
      res,
    );
  });

  it('should handle uepRequest returning null', async () => {
    const mockBase64 = Buffer.from('test').toString('base64');
    (retrieveUepDocumentFromWb as jest.Mock).mockResolvedValue(mockBase64);
    (fileType.fromBuffer as jest.Mock).mockResolvedValue({ ext: 'pdf', mime: 'application/pdf' });
    (uepRequest as jest.Mock).mockResolvedValue(null);

    await upload(req as Request, res as Response);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      expect.objectContaining({ code: 500, message: 'Failed to upload document to UEP service' }),
      req,
      res,
    );
  });

  it('should catch unexpected error and call error handler', async () => {
    const error = new Error('Unexpected failure');
    (retrieveUepDocumentFromWb as jest.Mock).mockRejectedValue(error);

    await upload(req as Request, res as Response);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, req, res);
  });
});
