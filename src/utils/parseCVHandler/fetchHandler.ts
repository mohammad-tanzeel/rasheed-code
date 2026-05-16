import { validatePayload } from 'controllers/uep/profile/updateParsedCVResult';
import { CVParsingAPICall, CVParsingIODataFormatType, JoiValidationErrorType } from 'types/cvParsing';
import { CV_PARSER_CONFIGURATION } from './constants';
import { getSectionFromCache } from './getSectionFromCache';
import makeAPIsConfig from './makeAPIsConfig';

export const fetchHandler = (parsedDataFromIO: CVParsingIODataFormatType, apiName: string) => {
  const { sectionKey, sectionParsedData, sectionProfileData } =
    getSectionFromCache(parsedDataFromIO, { apiName }) || {};
  if (sectionParsedData && sectionKey) {
    let response: any = { ...sectionParsedData };
    if ('items' in sectionParsedData) {
      const { items } = sectionParsedData;
      response = { ...response, items: Object.values(items) };
    } else if (sectionProfileData) {
      // eslint-disable-next-line security/detect-object-injection
      const { listOfModifiedKeyChecks } = CV_PARSER_CONFIGURATION[sectionKey];
      if (Array.isArray(listOfModifiedKeyChecks) && listOfModifiedKeyChecks.length > 0) {
        listOfModifiedKeyChecks.forEach((currentKeyDetails) => {
          const { getPropertyKey, modifiedCheckFlagKey } = currentKeyDetails;
          if (
            sectionParsedData[getPropertyKey as keyof typeof sectionParsedData] ===
            sectionProfileData[getPropertyKey as keyof typeof sectionProfileData]
          ) {
            response = { ...response, [modifiedCheckFlagKey]: false };
          } else {
            response = { ...response, [modifiedCheckFlagKey]: true };
          }
        });
      }
    }
    const updateProfileAPIs: CVParsingAPICall[] = makeAPIsConfig(parsedDataFromIO);
    const validationErrors: JoiValidationErrorType = validatePayload(updateProfileAPIs);
    return { ...response, validationErrors };
  }
  return null;
};
