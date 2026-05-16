import { CVParsingIODataFormatType } from 'types/cvParsing';
import { getSectionFromCache } from './getSectionFromCache';

export const deleteHandler = (parsedDataFromIO: CVParsingIODataFormatType, apiName: string, ssKey: string | number) => {
  let newParsedDataFromIO = { ...parsedDataFromIO };
  const { sectionKey, sectionParsedData } = getSectionFromCache(parsedDataFromIO, { apiName }) || {};
  if (sectionParsedData && sectionKey) {
    if (sectionParsedData && 'items' in sectionParsedData) {
      const { items } = sectionParsedData;
      if (ssKey in items) {
        // eslint-disable-next-line security/detect-object-injection
        delete items[ssKey];
        newParsedDataFromIO = {
          ...newParsedDataFromIO,
          [sectionKey]: { ...sectionParsedData, items: { ...items } },
        };
      }
    }
  }
  return newParsedDataFromIO;
};
