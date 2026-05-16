import { IcaResponseData } from './types';

/**
 * Util function to transform ICA response from 2.1 as it was in 1.0
 **/
const transformIcaResponse = (response: IcaResponseData) => {
  let { data } = response;

  if (data?.identityCard) {
    if (data.identityCard.issuDate) {
      data.identityCard.issuDate += '.000+04:00';
    }
    if (data.identityCard.expiryDate) {
      data.identityCard.expiryDate += '.000+04:00';
    }
  }

  if (data?.passport) {
    if (data.passport?.issuDate) {
      data.passport.issuDate += '.000+04:00';
    }
    if (data.passport?.expiryDate) {
      data.passport.expiryDate += '.000+04:00';
    }
  }

  if (data?.immigrationFile) {
    if (data.immigrationFile?.issuDate) {
      data.immigrationFile.issuDate += '.000+04:00';
    }
    if (data.immigrationFile?.expiryDate) {
      data.immigrationFile.expiryDate += '.000+04:00';
    }
  }

  return response;
};

export default transformIcaResponse;
