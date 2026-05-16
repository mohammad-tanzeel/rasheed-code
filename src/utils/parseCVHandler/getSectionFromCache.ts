import { CVParsingIODataFormatType, CV_PARSER_SECTIONS, SectionKeys } from 'types/cvParsing';

export const getSectionKey = (input: string): SectionKeys | undefined => {
  if (input === 'saveFulltimeStudent') {
    return CV_PARSER_SECTIONS.EDUCATION;
  }
  const sections = Object.values(CV_PARSER_SECTIONS);
  return sections.find((sec) => input.toLowerCase().includes(sec.toLowerCase()));
};
export const getSectionFromCache = (
  parsedDataFromIO: CVParsingIODataFormatType,
  { apiName, sectionKey }: { apiName?: string; sectionKey?: SectionKeys },
) => {
  let key = apiName ? getSectionKey(apiName) : sectionKey;
  if (!key) return null;
  const { parsedData, profileData } = parsedDataFromIO;

  /* eslint-disable security/detect-object-injection */
  return {
    sectionKey: key,
    sectionParsedData: parsedData[key] || null,
    sectionProfileData: profileData[key] || null,
  };
};
