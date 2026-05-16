import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import { retrieveUepDocumentFromWb } from 'services/uepDocument';
import FormData from 'form-data';
import fileType from 'file-type';
import { DocumentType, DOCUMENT_TYPES } from 'constants/uep';

const getFilenameWithoutExtension = (filename: string) => {
  return filename.substring(0, filename.lastIndexOf('.')) || filename;
};
export default async function upload(req: Request, res: Response): Promise<Response | void> {
  try {
    const { fileId, fileName, documentType } = req.body;

    if (!fileId || !fileName) {
      return handleUEPRequestError(
        {
          code: 400,
          message: 'Missing fileId or fileName in request body.',
        },
        req,
        res,
      );
    }
    const selectedDocumentTypeDetails = DOCUMENT_TYPES[documentType as DocumentType];
    const safeFileName = getFilenameWithoutExtension(fileName)
      .replace(/[^a-z0-9]/gi, '_')
      .toLowerCase();
    const url = `${config.uep.v1.document.upload}/${selectedDocumentTypeDetails.fileId}`;
    const method = 'POST';
    const base64File = await retrieveUepDocumentFromWb(req, fileId, true);
    if (!base64File) {
      return handleUEPRequestError(
        {
          code: 400,
          message: 'File not found for provided fileId.',
        },
        req,
        res,
      );
    }

    const buffer = Buffer.from(base64File, 'base64');
    const fileTypeRes = await fileType.fromBuffer(buffer);

    if (!fileTypeRes) {
      return handleUEPRequestError(
        {
          code: 400,
          message: 'Unable to detect file type.',
        },
        req,
        res,
      );
    }
    if (!selectedDocumentTypeDetails.allowedFileTypes.find((item) => item === fileTypeRes?.ext)) {
      return handleUEPRequestError(
        {
          code: 400,
          message: 'File type  not allowed to be upload',
          err: fileTypeRes,
        },
        req,
        res,
      );
    }
    const formData = new FormData();
    formData.append('file', buffer, `${safeFileName}.${fileTypeRes.ext}`);

    const response = await uepRequest({
      endpoint: url,
      method,
      req,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      formData,
    });

    if (!response) {
      return handleUEPRequestError(
        {
          code: 500,
          message: 'Failed to upload document to UEP service',
        },
        req,
        res,
      );
    }

    return createSuccessResponse(res, 200, response);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
