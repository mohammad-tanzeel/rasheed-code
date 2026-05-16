import { toTitleCase } from 'utils';
import { IcaResponseData, IcaTransformedResponseData, UaeData } from 'utils/types';

export const prepareJSDataPayload = (
  icaResponse: IcaResponseData,
  icaTransformedResponse: IcaTransformedResponseData | null,
  uaeData: UaeData,
  hasConsent: boolean | null,
) => {
  return {
    username: uaeData?.userUniqueIdentifier || null,
    password: uaeData?.idn || null,
    firstName: icaTransformedResponse?.names?.firstNameEn || null,
    lastName: icaTransformedResponse?.names?.lastNameEn || null,
    fullName: icaTransformedResponse?.names?.fullNameEn || null,
    email: uaeData?.userEmail || null,
    gender: icaResponse?.data?.gender?.enDesc ? toTitleCase(icaResponse.data.gender.enDesc) : null,
    passport: icaTransformedResponse?.passport || null,
    dateOfBirth: icaTransformedResponse?.dateOfBirth || null,
    emirate: icaTransformedResponse?.localAddress?.emirate || null,
    location: icaTransformedResponse?.localAddress?.city || null,
    user: uaeData,
    hasConsent: hasConsent || null,
  };
};
