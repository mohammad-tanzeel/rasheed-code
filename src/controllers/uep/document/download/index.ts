import { Request, Response } from 'express';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';
import fileType from 'file-type';

export default async function download(req: Request, res: Response): Promise<Response | void> {
  try {
    const { fileSSkey } = req.params;
    const { download, fileName } = req.query;

    const url = `${config.uep.v1.document.download}/${fileSSkey}`;
    const method = 'GET';
    const headers = {
      OSUID: req?.headers?.OSUID,
    };

    const buffer = await uepRequest({
      endpoint: url,
      method,
      req,
      headers,
      returnAsBuffer: true,
    });

    if (!buffer) {
      return handleUEPRequestError(
        {
          status: 500,
          message: 'Failed to fetch document from UEP service',
        },
        req,
        res,
      );
    }

    const type = await fileType.fromBuffer(buffer);
    const mime = type?.mime || 'application/octet-stream';
    const extension = type?.ext || 'bin';
    const filename = fileName || `document-${fileSSkey}.${extension}`;

    res.setHeader('Content-Type', mime);
    res.setHeader('Content-Disposition', `${download === 'true' ? 'attachment' : 'inline'}; filename="${filename}"`);

    return res.status(200).send(buffer);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
