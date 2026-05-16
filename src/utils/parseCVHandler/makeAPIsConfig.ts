import { CV_PARSER_CONFIGURATION } from './constants';
import { getPrimaryKeyDetailsFromConfig } from './formatData';
import { formatPayloadForCVParsing } from './formatPayload';
import { CVParsingAPICall, CVParsingIODataFormatType, CV_PARSER_SECTIONS, SectionKeys } from 'types/cvParsing';
import { getSectionFromCache } from './getSectionFromCache';

const makeAPIsConfig = (profileDataFromIo: CVParsingIODataFormatType) => {
  const updateProfileAPIs: CVParsingAPICall[] = [];
  Object.values(CV_PARSER_SECTIONS).forEach((sectionKey: SectionKeys) => {
    const sectionConfig = CV_PARSER_CONFIGURATION[sectionKey as keyof typeof CV_PARSER_CONFIGURATION];
    const { api } = sectionConfig;
    const { sectionParsedData } = getSectionFromCache(profileDataFromIo, { sectionKey }) || {};
    if (sectionParsedData) {
      const { primaryKeyIdForGet } = getPrimaryKeyDetailsFromConfig(sectionConfig);
      const payload = formatPayloadForCVParsing(sectionKey, sectionParsedData, { primaryKeyIdForGet });
      let overviewPayload;
      if (sectionConfig.overview) {
        overviewPayload = formatPayloadForCVParsing(sectionKey, sectionParsedData, { isOverview: true });
        if (overviewPayload) {
          updateProfileAPIs.push({
            ...sectionConfig.overview,
            apiName: sectionKey,
            payload: overviewPayload,
          });
        }
      }

      if (payload) {
        if (Array.isArray(payload)) {
          payload.forEach(({ data, id }) => {
            if (data) {
              updateProfileAPIs.push({
                ...api,
                apiName: sectionKey,
                payload: data,
                tempPrimaryKey: id,
              });
            }
          });
        } else {
          updateProfileAPIs.push({
            ...api,
            apiName: sectionKey,
            payload,
          });
        }
      }
    }
  });
  return updateProfileAPIs;
};
export default makeAPIsConfig;
