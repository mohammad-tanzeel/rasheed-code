// Place Session specific utils here
import get from 'lodash/get';
import { TammSession } from './types';

/**
 * Get Tamm User IDN
 * @param {Object} session
 * @returns {string}
 */
export const getLoggedInUserId = (session: TammSession) => get(session, 'IDN');
export const getLoggedInUnifiedId = (session: TammSession) => get(session, 'unifiedID');
export const getLoggedInUserEmail = (session: TammSession) => get(session, 'User Email');
export const getLoggedInUserName = (session: TammSession, language: string = 'EN') =>
  get(session, 'First Name ' + language);
export const getLoggedInUserLastName = (session: TammSession, language: string = 'EN') =>
  get(session, 'Last Name ' + language);
export const getLoggedInUserFullName = (session: TammSession, language: string = 'EN') =>
  get(session, 'First Name ' + language);
export const getLoggedInUserFullNameEN = (session: TammSession) => get(session, 'Full Name EN');
export const getLoggedInUserFullNameAR = (session: TammSession) => get(session, 'Full Name AR');
export const getLoggedInUserPhone = (session: TammSession) => get(session, 'Mobile');
export const getLoggedInUserUuid = (session: TammSession) => get(session, 'User Unique Identifier');
export const getLoggedInUserNationality = (session: TammSession) => get(session, 'Nationality EN');
export const getLoggedInUserType = (session: TammSession) => get(session, 'Type');
export const getLoggedInUserDob = (session: TammSession) => get(session, 'Date Of Birth');
export const getLoggedInUserPhoto = (session: TammSession) => get(session, 'Photo');
export const getLoggedInUserGender = (session: TammSession) => get(session, 'Gender');
export const getLoggedInUserAddressCity = (session: TammSession) => get(session, 'Home Address City Description EN');
export const getLoggedInUserAddressEmirate = (session: TammSession) =>
  get(session, 'Home Address Emirate Description EN');
export const getLoggedInUserAddressPOBox = (session: TammSession) => get(session, 'Home Address PO Box');
export const getJobSeekerId = (session: TammSession) => get(session, 'Job Seeker ID');
export const getLoggedInUserCardExpiryDate = (session: TammSession) => get(session, 'Card Expiry Date');
export const getLoggedInUserCardHolderSignatureImage = (session: TammSession) =>
  get(session, 'Card Holder Signature Image');
export const getLoggedInUserFirstNameAr = (session: TammSession) => get(session, 'First Name AR');
export const getLoggedInUserFirstNameEn = (session: TammSession) => get(session, 'First Name EN');
export const getLoggedInUserLastNameAr = (session: TammSession) => get(session, 'Last Name AR');
export const getLoggedInUserLastNameEn = (session: TammSession) => get(session, 'Last Name EN');
export const getLoggedInUserMaritalStatus = (session: TammSession) => get(session, 'Marital Status');
export const getLoggedInUserMotherFirstNameAr = (session: TammSession) => get(session, 'Mother First Name AR');
export const getLoggedInUserMotherFirstNameEn = (session: TammSession) => get(session, 'Mother First Name EN');
export const getLoggedInUserNationalityEn = (session: TammSession) => get(session, 'Nationality EN');
export const getLoggedInUserResidencyExpiryDate = (session: TammSession) => get(session, 'Residency Expiry Date');
export const getLoggedInUserResidencyNumber = (session: TammSession) => get(session, 'Residency Number');
export const getLoggedInUserOriginalType = (session: TammSession) => get(session, 'OriginalType');
export const getLoggedInUserProvider = (session: TammSession) => get(session, 'provider');
export const getLoggedInUserPassportNumber = (session: TammSession) => get(session, 'passportNumber');
export const getLoggedInUserPassportExpiryDate = (session: TammSession) => get(session, 'passportexpiryDate');

export default {
  getLoggedInUserId,
  getLoggedInUserEmail,
  getLoggedInUserPhone,
  getLoggedInUserUuid,
  getLoggedInUserNationality,
  getLoggedInUserType,
  getLoggedInUserDob,
  getLoggedInUserFullNameEN,
  getLoggedInUserFullNameAR,
  getLoggedInUserPhoto,
  getLoggedInUserGender,
  getLoggedInUserAddressCity,
  getLoggedInUserAddressEmirate,
  getLoggedInUserAddressPOBox,
  getJobSeekerId,
  getLoggedInUserCardExpiryDate,
  getLoggedInUserCardHolderSignatureImage,
  getLoggedInUserFirstNameAr,
  getLoggedInUserFirstNameEn,
  getLoggedInUserLastNameAr,
  getLoggedInUserLastNameEn,
  getLoggedInUserMaritalStatus,
  getLoggedInUserMotherFirstNameAr,
  getLoggedInUserMotherFirstNameEn,
  getLoggedInUserNationalityEn,
  getLoggedInUserResidencyExpiryDate,
  getLoggedInUserResidencyNumber,
  getLoggedInUserOriginalType,
  getLoggedInUserProvider,
};
