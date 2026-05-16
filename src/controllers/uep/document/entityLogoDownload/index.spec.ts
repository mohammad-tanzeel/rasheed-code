import entityLogoDownload from './index';
import { Request, Response } from 'express';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import config from 'config/environment/service';
import fileType from 'file-type';

jest.mock('services/uepRequest');
jest.mock('services/errorHandling', () => ({
  handleUEPRequestError: jest.fn(),
}));
jest.mock('file-type', () => ({
  fromBuffer: jest.fn(),
}));

describe('entityLogoDownload', () => {
  const mockReq = {
    params: { fileSSkey: '12345' },
    query: { download: 'true' },
    headers: { OSUID: 'mock-osuid' },
  } as unknown as Request;

  const mockRes = {
    setHeader: jest.fn(),
    status: jest.fn().mockReturnThis(),
    send: jest.fn(),
  } as unknown as Response;

  it('should return the file buffer with correct headers if uepRequest succeeds', async () => {
    const mockBuffer = Buffer.from('mock file content');
    const mockFileType = { mime: 'application/pdf', ext: 'pdf' };

    (uepRequest as jest.Mock).mockResolvedValue(mockBuffer);
    (fileType.fromBuffer as jest.Mock).mockResolvedValue(mockFileType);

    await entityLogoDownload(mockReq, mockRes);

    expect(uepRequest).toHaveBeenCalledWith({
      endpoint: `${config.uep.v1.document.entityLogoDownload}/12345`,
      method: 'GET',
      req: mockReq,
      headers: { OSUID: 'mock-osuid' },
      returnAsBuffer: true,
    });

    expect(fileType.fromBuffer).toHaveBeenCalledWith(mockBuffer);
    expect(mockRes.setHeader).toHaveBeenCalledWith('Content-Type', 'application/pdf');
    expect(mockRes.setHeader).toHaveBeenCalledWith('Content-Disposition', 'attachment; filename="document-12345.pdf"');
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.send).toHaveBeenCalledWith(mockBuffer);
  });

  it('should handle errors properly if uepRequest fails', async () => {
    const error = new Error('Request failed');
    (uepRequest as jest.Mock).mockRejectedValue(error);

    await entityLogoDownload(mockReq, mockRes);

    expect(handleUEPRequestError).toHaveBeenCalledWith(error, mockReq, mockRes);
  });

  it('should return 500 if the file buffer is not found', async () => {
    (uepRequest as jest.Mock).mockResolvedValue(null);

    await entityLogoDownload(mockReq, mockRes);

    expect(handleUEPRequestError).toHaveBeenCalledWith(
      { status: 500, message: 'Failed to fetch document from UEP service' },
      mockReq,
      mockRes,
    );
  });

  it('should handle when download query is not true', async () => {
    mockReq.query.download = 'false';
    const mockBuffer = Buffer.from('mock file content');
    const mockFileType = { mime: 'application/pdf', ext: 'pdf' };

    (uepRequest as jest.Mock).mockResolvedValue(mockBuffer);
    (fileType.fromBuffer as jest.Mock).mockResolvedValue(mockFileType);

    await entityLogoDownload(mockReq, mockRes);

    expect(mockRes.setHeader).toHaveBeenCalledWith('Content-Disposition', 'inline; filename="document-12345.pdf"');
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.send).toHaveBeenCalledWith(mockBuffer);
  });

  it('should handle when fileType.fromBuffer returns null', async () => {
    mockReq.query.download = 'true';

    const mockBuffer = Buffer.from('mock file content');
    (uepRequest as jest.Mock).mockResolvedValue(mockBuffer);
    (fileType.fromBuffer as jest.Mock).mockResolvedValue(null);

    await entityLogoDownload(mockReq, mockRes);

    expect(mockRes.setHeader).toHaveBeenCalledWith('Content-Type', 'application/octet-stream');
    expect(mockRes.setHeader).toHaveBeenCalledWith('Content-Disposition', 'attachment; filename="document-12345.bin"');
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.send).toHaveBeenCalledWith(mockBuffer);
  });
});
