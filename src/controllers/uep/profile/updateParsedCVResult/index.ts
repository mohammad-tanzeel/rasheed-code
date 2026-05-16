import { Request, Response } from 'express';
import { handleUEPRequestError } from 'services/errorHandling';
import { getProfileDataFromIO } from 'utils/parseCVHandler';
import { createErrorResponse, createSuccessResponse } from '@tamm/response';
import uepRequest from 'services/uepRequest';
import makeAPIsConfig from 'utils/parseCVHandler/makeAPIsConfig';
import { CVParsingAPICall, JoiValidationErrorType } from 'types/cvParsing';

export const validatePayload = (updateProfileAPIs: CVParsingAPICall[]) => {
  let validationErrors: JoiValidationErrorType = {};
  updateProfileAPIs.forEach((api) => {
    const { apiName: sectionName, payload, validationSchema, tempPrimaryKey } = api;
    const { error } = validationSchema.validate(payload, { abortEarly: false });
    if (error) {
      if (!validationErrors[sectionName as keyof typeof validationErrors])
        validationErrors[sectionName as keyof typeof validationErrors] = {};
      const { details } = error;
      let validationErrorsDetail: any = {};
      details.forEach((detail) => {
        const { context, message } = detail;
        const { key } = context || {};
        if (key) validationErrorsDetail = { ...validationErrorsDetail, [key]: message };
      });
      if (tempPrimaryKey) {
        validationErrors[sectionName as keyof typeof validationErrors] = {
          ...validationErrors[sectionName as keyof typeof validationErrors],
          [tempPrimaryKey]: validationErrorsDetail,
        };
      } else {
        validationErrors[sectionName as keyof typeof validationErrors] = {
          ...validationErrors[sectionName as keyof typeof validationErrors],
          validationErrorsDetail,
        };
      }
    }
  });
  return validationErrors;
};
export default async function updateParsedCVResult(req: Request, res: Response) {
  try {
    const profileDataFromIo = await getProfileDataFromIO(req);

    if (!profileDataFromIo) {
      return createErrorResponse(req, res, 400, 'cvSSKey NOT FOUND');
    }
    const updateProfileAPIs: CVParsingAPICall[] = makeAPIsConfig(profileDataFromIo?.data);
    const validationErrors: JoiValidationErrorType = validatePayload(updateProfileAPIs);

    const validDataProfileAPIs: CVParsingAPICall[] = [];
    const apiCalls: any[] = updateProfileAPIs
      .filter((updateProfileAPI) => {
        const { tempPrimaryKey, apiName } = updateProfileAPI;
        /* eslint-disable security/detect-object-injection */
        if (tempPrimaryKey) return !validationErrors?.[apiName]?.[tempPrimaryKey];
        return !validationErrors?.[apiName];
      })
      .map((api) => {
        validDataProfileAPIs.push(api);
        return uepRequest({
          endpoint: api.endpoint,
          method: api.method,
          req,
          ...(api.payload && { formData: api.payload }),
        });
      });
    const cvParsingSaveApiResponses = await Promise.allSettled(apiCalls);
    const response = { success: true };
    let isAllSuccess = true;
    let errors: any = {};
    cvParsingSaveApiResponses.forEach((cvParsingSaveApiResponse, index) => {
      if ('status' in cvParsingSaveApiResponse && cvParsingSaveApiResponse.status === 'rejected') {
        isAllSuccess = false;
        const { apiName, tempPrimaryKey, payload } = validDataProfileAPIs[index];
        if (!errors[apiName]) errors[apiName] = {};
        errors[apiName] = tempPrimaryKey
          ? { [tempPrimaryKey]: { reason: cvParsingSaveApiResponse.reason } }
          : { reason: cvParsingSaveApiResponse.reason };
        req.log.error('Error While Processing CV Parsing', { error: cvParsingSaveApiResponse.reason, payload });
      }
    });
    return createSuccessResponse(res, 200, { ...response, success: isAllSuccess, errors });
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
