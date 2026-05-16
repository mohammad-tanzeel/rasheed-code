import { IVariables } from '@tamm/camunda-client';
import serviceConfig from '../../config/environment/service';
import request from 'services/tammRequest';
import { ClientRequest } from '@tamm/request';
import { Request } from 'express';
import FormData from 'form-data';

const uepRequest = async ({
  endpoint,
  method,
  req,
  params,
  returnAsBuffer,
  formData,
  headers,
}: {
  endpoint: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  req: ClientRequest | Request;
  params?: object;
  returnAsBuffer?: boolean;
  headers?: Record<string, unknown>;
  formData?: FormData | Record<string, any>;
}) => {
  let acceptLanguage: string | string[] = 'en';
  const requestConfig: IVariables = {
    url: `${serviceConfig.uep.baseUrl}${endpoint}`,
    method,
    headers: {
      'Content-Type': 'application/json',
      [serviceConfig.authHeaders.internal]: serviceConfig.uep.apiGatewayKey,
      ...headers,
    },
    responseType: returnAsBuffer ? 'arraybuffer' : 'json',
  };
  const defaultHeaders = req.headers;
  if (params) {
    requestConfig['params'] = { ...params };
  }
  if (method === 'POST' || method === 'PUT') {
    requestConfig['data'] = !formData ? { ...req.body } : formData;
  }

  if (defaultHeaders) {
    const osuid = defaultHeaders['osuid'] || defaultHeaders['OSUID'];
    acceptLanguage = defaultHeaders['Accept-Language'] || defaultHeaders['accept-language'] || acceptLanguage;
    if (osuid) {
      requestConfig.headers['OSUID'] = osuid;
    }
    if (acceptLanguage) {
      requestConfig.headers['Accept-Language'] = acceptLanguage;
    }
  }

  try {
    const response = await request(requestConfig, req);
    if (returnAsBuffer && response?.data) {
      const buffer = Buffer.from(response.data);
      return buffer;
    }
    return response?.data?.data || response?.data;
  } catch (error) {
    const axiosError = error as any;
    let statusCode = axiosError?.response?.status || 500;
    let nativeError = 'Internal Server Error';
    let message = 'Internal Server Error';
    let validationErrors = null;
    let errors = axiosError?.response?.data?.error?.detail?.errors;
    if (Array.isArray(errors) && errors.length === 1) {
      const { validationErrors: validationErrorArr } = errors[0];
      nativeError = acceptLanguage === 'ar' ? errors[0].descriptionAr : errors[0].descriptionEn;
      message = acceptLanguage === 'ar' ? errors[0].descriptionAr : errors[0].descriptionEn;
      validationErrors = validationErrorArr;
    } else {
      message = axiosError?.response?.data;
    }
    req.log.error('UEP Request: Failed to fetch data', error);

    throw {
      status: statusCode,
      message: message,
      error: nativeError,
      validationErrors,
    };
  }
};

export default uepRequest;
