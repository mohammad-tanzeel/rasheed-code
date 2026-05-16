import { Request } from 'express';
import {
  CVDataSection,
  CVParsingIODataFormatType,
  CV_PARSER_SECTIONS,
  SectionKeys,
  SectionValues,
} from 'types/cvParsing';
import { ContactInfoSectionType } from 'types/profile/contactInfo';
import { PersonalInfoPayloadType, PersonalInfoSectionType } from 'types/profile/personalInfo';
import { CV_PARSER_CONFIGURATION } from './constants';
import { formatData, formatPayloadDataForBasicInfo } from './formatData';
import formatPayloadDataForAdditionalInfo from './formatData/formatPayloadDataForAdditionalInfo';
import formatPayloadDataForJobPreference from './formatData/formatPayloadDataForJobPreference';
import { getSectionFromCache } from './getSectionFromCache';

const formatPayloadForLookUps = async (
  req: Request,
  {
    sectionData,
    sectionKey,
    payload,
    sectionConfig,
  }: {
    sectionData: Exclude<SectionValues, PersonalInfoSectionType | ContactInfoSectionType>;
    sectionKey: Exclude<SectionKeys, 'personalInfo' | 'contactInfo'>;
    payload: Record<string, any>;
    sectionConfig: CVDataSection;
  },
) => {
  let newSectionData: Record<string, any> = { ...sectionData };
  const { data, primaryKeyValue } = await formatData(req, {
    payload,
    sectionConfig,
  });
  switch (sectionKey) {
    case 'residenceInfo':
      newSectionData = {
        ...data,
        isSavedToDB: false,
      };
      break;
    case 'additionalInfo':
      newSectionData = {
        ...formatPayloadDataForAdditionalInfo(data),
        isSavedToDB: false,
      };
      break;
    case 'jobPreference':
      newSectionData = {
        ...sectionData,
        ...formatPayloadDataForJobPreference(data),
        isSavedToDB: false,
      };
      break;
    case 'skills':
      newSectionData = {
        ...data,
        ...payload,
        isSavedToDB: false,
      };
    default:
      if ('isFullTimeStudent' in payload) {
        newSectionData = {
          ...sectionData,
          ...payload,
          isFulltimeStudentUpdated: true,
          isSavedToDB: false,
        };
      } else if (primaryKeyValue && 'items' in sectionData) {
        const { items } = sectionData;
        items[primaryKeyValue as keyof typeof items] = { ...data, isSavedToDB: false };
        newSectionData = { ...newSectionData, items: { ...items } };
      } else if ('hasCertificate' in payload && sectionKey === CV_PARSER_SECTIONS.CERTIFICATE) {
        newSectionData = {
          ...sectionData,
          ...payload,
          isSavedToDB: false,
        };
      } else {
        newSectionData = {
          ...sectionData,
          ...data,
          isSavedToDB: false,
        };
      }
      break;
  }

  return newSectionData;
};
export const saveHandler = async (
  req: Request,
  {
    parsedDataFromIO,
    apiName,
    payload,
  }: { parsedDataFromIO: CVParsingIODataFormatType; apiName: string; payload: PersonalInfoPayloadType | any },
) => {
  const { sectionKey, sectionParsedData } = getSectionFromCache(parsedDataFromIO, { apiName }) || {};
  if (sectionKey && sectionParsedData) {
    // eslint-disable-next-line security/detect-object-injection
    const sectionConfig = CV_PARSER_CONFIGURATION[sectionKey];
    let newSectionData: Record<string, any> = { ...sectionParsedData };
    switch (sectionKey) {
      case 'personalInfo':
        newSectionData = {
          ...formatPayloadDataForBasicInfo(sectionParsedData as PersonalInfoSectionType, payload),
          isSavedToDB: false,
        };
        break;
      case 'contactInfo':
        newSectionData = {
          ...sectionParsedData,
          ...payload,
          isSavedToDB: false,
        };
        break;
      default:
        newSectionData = await formatPayloadForLookUps(req, {
          sectionData: newSectionData as Exclude<SectionValues, PersonalInfoSectionType | ContactInfoSectionType>,
          sectionKey,
          payload,
          sectionConfig,
        });
        break;
    }
    return { ...parsedDataFromIO, parsedData: { ...parsedDataFromIO.parsedData, [sectionKey]: { ...newSectionData } } };
  }
  return null;
};
