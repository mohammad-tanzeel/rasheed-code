import { Request, Response } from 'express';
import config from 'config/environment/service';
import transformIcaResponse from 'utils/transformIcaResponse';
import {
  transformIcaDob,
  transformIcaLocalAddress,
  transformIcaNames,
  transformIcaPassport,
} from 'utils/helpers/transformIcaProperties';
import { getLoggedInUserId } from 'utils/session';
import {
  IcaResponseError,
  IcaTransformedResponseData,
  IcaTransformedResponseDataLocalAddress,
  IcaTransformedResponseDataNames,
  IcaTransformedResponseDataPassport,
  TammSession,
  uepIcaResponseData,
} from 'utils/types';
import uepRequest from 'services/uepRequest';

export const getIcaData = async (session: TammSession | null, req: Request, res: Response) => {
  try {
    if (!session) {
      throw Error('Session cannot be null');
    }

    let icaError = null;
    let icaResponse: uepIcaResponseData;
    let icaTransformedResponse: IcaTransformedResponseData = {};

    const IDN = session ? getLoggedInUserId(session) : null;
    const method = 'POST';
    const body = {
      identityCardNumber: IDN,
    };

    icaResponse = await uepRequest({
      endpoint: config.enc12x12.ica.getPersonProfile,
      method,
      req,
      formData: body,
    });

    if (icaResponse?.status === 'error') {
      throw icaResponse?.error;
    }
    req.log.info('ICA RESPONSE ==>', icaResponse);

    icaResponse = transformIcaResponse(icaResponse);

    let passport: IcaTransformedResponseDataPassport | null = null;
    let dateOfBirth: string | null = null;
    let localAddress: IcaTransformedResponseDataLocalAddress | null = null;
    let names: IcaTransformedResponseDataNames | null = null;

    if (icaResponse?.passport) {
      passport = { ...transformIcaPassport(icaResponse.passport) };
    }

    if (icaResponse?.dateOfBirth) {
      dateOfBirth = transformIcaDob(icaResponse?.dateOfBirth);
    }

    if (icaResponse?.addresses?.address?.localAddress) {
      localAddress = { ...transformIcaLocalAddress(icaResponse?.addresses?.address?.localAddress) };
    }

    if (icaResponse?.personName) {
      names = { ...transformIcaNames(icaResponse?.personName) };
    }

    icaTransformedResponse = {
      passport,
      dateOfBirth,
      localAddress,
      names,
    };

    return { icaResponse, icaTransformedResponse, icaError };
  } catch (err) {
    const error = err as IcaResponseError;
    req.log.error('ICA Error: ICA call went wrong. ==>', error);
    const errorMessage = `ICA Error: ${
      error?.errorDescriptionEn || error?.errorDescriptionAr || error?.message || 'ICA call went wrong.'
    }`;
    return {
      icaResponse: null,
      icaTransformedResponse: null,
      icaError: { req, res, code: 400, message: errorMessage || '' },
    };
  }
};
