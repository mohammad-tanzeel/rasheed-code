import getLookupData from '../getLookupData';
import formatPayloadDataForBasicInfo from './formatPayloadDataForBasicInfo';
import { Request } from 'express';
import { generateTempCustomUUID } from 'utils/helpers/uuidGenerator';
import { CVDataSection } from 'types/cvParsing';

const getPrimaryKeyDetailsFromConfig = (config: CVDataSection) => {
  const { autoPrimaryKey } = config;
  const primaryKeyIdForPost = autoPrimaryKey?.post;
  const primaryKeyIdForGet = autoPrimaryKey?.get;
  return { primaryKeyIdForPost, primaryKeyIdForGet };
};
const formatNonLookupData = (nonLookupConfig: Record<string, any> | undefined, payload: Record<string, any>) => {
  if (nonLookupConfig && Object.keys(nonLookupConfig).length > 0) {
    let data: Record<string, any> = {};
    Object.keys(nonLookupConfig).forEach((key) => {
      const { getValue } = nonLookupConfig[key as keyof typeof nonLookupConfig];

      data = { [getValue as keyof typeof data]: payload[key as keyof typeof payload] };
    });
    return data;
  }
  return null;
};
const formatDocument = (documents: Record<string, any> | undefined, payload: Record<string, any>) => {
  if (documents && Object.keys(documents).length > 0) {
    let data: Record<string, any> = {};
    Object.keys(documents).forEach((documentKey) => {
      const { getValue } = documents[documentKey as keyof typeof documents];

      data = { [getValue as keyof typeof data]: payload[documentKey as keyof typeof payload] };
    });
    return data;
  }
  return null;
};
const formatLookup = async (
  req: Request,
  { payload, sectionConfig }: { payload: Record<string, any>; sectionConfig: CVDataSection },
) => {
  let data = { ...payload };
  if ('lookups' in sectionConfig && sectionConfig.lookups) {
    const { lookups } = sectionConfig;

    // Get list of all API calls for getLookupData
    const lookUpApiCalls = Object.keys(lookups)
      .filter((key) => !!payload[key as keyof typeof payload])
      ?.map((key) => {
        const { lookupTypeId, isMany } = lookups[key as keyof typeof sectionConfig];
        if (isMany) {
          return {
            ...lookups[key as keyof typeof lookups],
            api: getLookupData(req, { lookupType: lookupTypeId, lookupIds: payload[key as keyof typeof payload] }),
          };
        } else {
          return {
            ...lookups[key as keyof typeof lookups],
            api: getLookupData(req, { lookupType: lookupTypeId, lookupId: payload[key as keyof typeof payload] }),
          };
        }
      });

    const lookUpApiResponses = await Promise.all(lookUpApiCalls.map((apiCall) => apiCall.api));
    lookUpApiResponses.forEach((responseItem, lookupTypeId) => {
      // eslint-disable-next-line security/detect-object-injection
      const { getValue, getId, isMany, formatForGetData } = lookUpApiCalls[lookupTypeId];
      if (isMany && formatForGetData) {
        const formattedResponse = responseItem?.items.map((item: any) => ({
          [formatForGetData.id]: item.id,
          [formatForGetData.value]: { ...item.name },
        }));
        data = { ...data, [getValue]: [...formattedResponse] };
      } else {
        const selectedItem = responseItem?.items?.[0];
        if (selectedItem) {
          if (getId) {
            data = { ...data, [getId]: selectedItem.id };
          }
          data = { ...data, [getValue]: { ...selectedItem.name } };
        }
      }
    });
  }
  return data;
};
const formatData = async (
  req: Request,
  { payload, sectionConfig }: { payload: Record<string, any>; sectionConfig: CVDataSection },
) => {
  const { autoPrimaryKey, documents, nonLookups } = sectionConfig;
  const { primaryKeyIdForPost, primaryKeyIdForGet } = getPrimaryKeyDetailsFromConfig(sectionConfig);
  let data = payload?.jobExperience ? { ...payload.jobExperience } : { ...payload };
  let primaryKeyValue = '';
  data = await formatLookup(req, { payload: { ...data }, sectionConfig });
  if (primaryKeyIdForPost && primaryKeyIdForGet) {
    primaryKeyValue = data[primaryKeyIdForPost as keyof typeof data];
    // Generate new temp primary key for insert usecase
    if (autoPrimaryKey && !primaryKeyValue) {
      primaryKeyValue = generateTempCustomUUID();
    }
    data[primaryKeyIdForPost as keyof typeof data] = data[primaryKeyIdForGet as keyof typeof data] = primaryKeyValue;
  }
  const documentData = formatDocument(documents, { ...data });
  if (documentData) data = { ...data, ...documentData };
  const nonLookupData = formatNonLookupData(nonLookups, { ...data });
  if (nonLookupData) data = { ...data, ...nonLookupData };
  return { data, primaryKeyIdForGet, primaryKeyValue, primaryKeyIdForPost };
};
export { formatPayloadDataForBasicInfo, formatData, getPrimaryKeyDetailsFromConfig };
