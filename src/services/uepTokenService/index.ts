import { EMIRATI_NATIONALITY_ID } from 'constants/uep';
import config from 'config/environment/service';
import { Request, Response } from 'express';
import { getUserInfoWithValidation } from 'services/authService';
import { getIcaData } from 'services/icaService';
import uepRequest from 'services/uepRequest';
import {
  getLoggedInUserUuid,
  getLoggedInUserNationalityEn,
  getLoggedInUserFirstNameAr,
  getLoggedInUserFirstNameEn,
  getLoggedInUserLastNameAr,
  getLoggedInUserLastNameEn,
  getLoggedInUserFullNameAR,
  getLoggedInUserFullNameEN,
  getLoggedInUserEmail,
  getLoggedInUserPhone,
  getLoggedInUserId,
  getLoggedInUserDob,
  getLoggedInUserGender,
  getLoggedInUnifiedId,
} from 'utils/session';
import { formatDate, getUepGenderId, normalizeUAEMobile, santizeFullName } from 'utils/uep/helper';

const getUEPToken = async (req: Request, res: Response) => {
  const accessToken = req.header('Authorization');
  const thirdPartyToken = req.header('Auth-Third-Party-Token');
  if (!accessToken || !thirdPartyToken) {
    throw new Error('Access denied. No token provided');
  }
  try {
    const session = await getUserInfoWithValidation(req);
    const uuid = getLoggedInUserUuid(session);
    const nationality = getLoggedInUserNationalityEn(session);
    if (!uuid) {
      throw new Error('Access denied. Invalid Token');
    }
    if (nationality !== 'ARE') {
      throw new Error('Access denied. Only Applicable for Emiratis');
    }

    const { icaResponse } = await getIcaData(session, req, res);
    const { passport, familyBookNumber } = icaResponse || {};
    const { expiryDate: passportExpiryDate, number: passportNumber, issuDate: passportIssueDate } = passport || {};
    const formData = {
      uuid,
      unifiedNumber: getLoggedInUnifiedId(session) || icaResponse?.unifiedNumber,
      firstNameAr: getLoggedInUserFirstNameAr(session) || icaResponse?.personName?.firstNameArabic,
      firstNameEn: getLoggedInUserFirstNameEn(session) || icaResponse?.personName?.firstNameEnglish,
      secoundNameAr: getLoggedInUserLastNameAr(session) || icaResponse?.personName?.secondNameArabic,
      secoundNameEn: getLoggedInUserLastNameEn(session) || icaResponse?.personName?.secondNameEnglish,
      fullNameAr: santizeFullName(getLoggedInUserFullNameAR(session) || icaResponse?.personName?.fullArabicName || ''),
      fullNameEn: santizeFullName(getLoggedInUserFullNameEN(session) || icaResponse?.personName?.fullEnglishName || ''),
      email: getLoggedInUserEmail(session),
      mobileNumber: normalizeUAEMobile(getLoggedInUserPhone(session) || ''),
      emiratesID: getLoggedInUserId(session),
      nationalityId: EMIRATI_NATIONALITY_ID,
      dateOfBirth: formatDate(getLoggedInUserDob(session) || icaResponse?.dateOfBirth || ''),
      genderId: getUepGenderId(getLoggedInUserGender(session)),
      passportNumber: passportNumber || '',
      passportExpiryDate: formatDate(passportExpiryDate || ''),
      familyBookId: familyBookNumber || '',
      passportIssueDate: formatDate(passportIssueDate || ''),
    };

    const response = await uepRequest({
      endpoint: config.uep.v1.createUpdateUser,
      method: 'POST',
      req,
      formData,
    });
    return { response, accessToken };
  } catch (err) {
    req.log.error('getUEPToken: Access denied', { err });
    req.log.info('getUEPToken: error response', err);
    throw err;
  }
};
export { getUEPToken };
