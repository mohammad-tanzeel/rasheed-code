import { TammRequestConfig } from '@tamm/request';
import { Request } from 'express';
import serviceConfig from '../../config/environment/service';
import request from '../tammRequest';
interface IDocumentStoreQueryObj {
  appId: string;
  userId: string;
  stage: string;
}

const retrieveUepDocumentFromWb = async (
  req: Request,
  fileName: string,
  isBase64: boolean = false,
  queryObj: IDocumentStoreQueryObj = {
    appId: serviceConfig.document.appId,
    userId: serviceConfig.document.userId,
    stage: '',
  },
) => {
  const fileNameEncoded = encodeURIComponent(fileName);

  const { appId, userId } = queryObj;
  const url = `${serviceConfig.document.host}${serviceConfig.document.endpoint}?appId=${appId}&userId=${userId}&stage=/tmp/workbench/upload/&fileName=${fileNameEncoded}`;
  const { apiGatewayKey } = serviceConfig.uep;
  const requestConfig: TammRequestConfig = {
    url,
    method: 'get',
    headers: {
      [serviceConfig.authHeaders.internal]: apiGatewayKey,
      'Content-Type': 'application/json',
    },
    responseType: 'arraybuffer',
  };

  try {
    const response = await request(requestConfig, req);
    if (isBase64) {
      req.log.info('RETRIEVE DOCUMENT SERVICE FROM WB', response?.data !== '');

      return Buffer.from(response.data, 'binary').toString('base64');
    }
    return response.data;
  } catch (err) {
    return null;
  }
};

export { retrieveUepDocumentFromWb };
