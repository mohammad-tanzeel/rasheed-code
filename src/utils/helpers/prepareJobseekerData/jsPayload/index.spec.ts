import { icaResponseMock } from 'mocks/icaResponse';
import { prepareJSDataPayload } from './index';
import { sessionMock } from 'mocks/session';
import { IcaResponseData, IcaTransformedResponseData, TammSession } from 'utils/types';
import { toTitleCase } from 'utils';
import {
  getLoggedInUserCardExpiryDate,
  getLoggedInUserCardHolderSignatureImage,
  getLoggedInUserGender,
  getLoggedInUserId,
  getLoggedInUserPhone,
  getLoggedInUserMotherFirstNameAr,
  getLoggedInUserMotherFirstNameEn,
  getLoggedInUserNationalityEn,
  getLoggedInUserPhoto,
  getLoggedInUserResidencyExpiryDate,
  getLoggedInUserResidencyNumber,
  getLoggedInUserType,
  getLoggedInUserOriginalType,
  getLoggedInUserEmail,
  getLoggedInUserUuid,
} from 'utils/session';

const prepareUAEData = (
  session: TammSession | null,
  icaResponse: IcaResponseData | null,
  icaTransformedResponse: IcaTransformedResponseData,
) => {
  return {
    cardExpiryDate: session ? getLoggedInUserCardExpiryDate(session) : null,
    cardHolderSignatureImage: session ? getLoggedInUserCardHolderSignatureImage(session) : null,
    dateOfBirth: icaTransformedResponse?.dateOfBirth || null,
    emirate: icaTransformedResponse?.localAddress?.emirate || null,
    firstNameAr: icaTransformedResponse?.names?.firstNameAr || null,
    firstNameEn: icaTransformedResponse?.names?.firstNameEn || null,
    fullNameAr: icaTransformedResponse?.names?.fullNameAr || null,
    fullNameEn: icaTransformedResponse?.names?.fullNameEn || null,
    gender: session ? getLoggedInUserGender(session) : null,
    homeAdressCityDescriptionEn: icaTransformedResponse?.localAddress?.city || null,
    homeAdressEmirateDescriptionEn: icaTransformedResponse?.localAddress?.emirate || null,
    homeAdressPoBox: icaTransformedResponse?.localAddress?.pobox || null,
    idn: session ? getLoggedInUserId(session) : null,
    lastNameAr: icaTransformedResponse?.names?.lastNameAr || null,
    lastNameEn: icaTransformedResponse?.names?.lastNameEn || null,
    location: icaTransformedResponse?.localAddress?.city || null,
    maritalStatus: icaResponse?.data?.maritalStatus?.enDesc ? toTitleCase(icaResponse.data.maritalStatus.enDesc) : null,
    mobile: session ? getLoggedInUserPhone(session) : null,
    motherFirstNameAr: session ? getLoggedInUserMotherFirstNameAr(session) : null,
    motherFirstNameEn: session ? getLoggedInUserMotherFirstNameEn(session) : null,
    nationalityEn: session ? getLoggedInUserNationalityEn(session) : null,
    photo: session ? getLoggedInUserPhoto(session) : null,
    residencyExpiryDate: session ? getLoggedInUserResidencyExpiryDate(session) : null,
    residencyNumber: session ? getLoggedInUserResidencyNumber(session) : null,
    type: session ? getLoggedInUserType(session) : null,
    originalType: session ? getLoggedInUserOriginalType(session) : null,
    userEmail: session ? getLoggedInUserEmail(session) : null,
    userUniqueIdentifier: session ? getLoggedInUserUuid(session) : null,
  };
};
const transformedResponse: IcaTransformedResponseData = {
  passport: {
    number: 'RKZN27895',
    expDate: '2030-10-03',
    issuedByTranslatable: {
      en: 'UNITED ARAB EMIRATES',
      ar: 'الإمارات العربية المتحدة',
    },
    placeOfIssue: 'ابوظبى',
    issueDate: '2014-01-28',
  },
  dateOfBirth: '1-7-1985',
  localAddress: {
    emirate: 'Abu Dhabi',
    city: 'Ghayathi',
    area: {
      id: 11600116,
      arDesc: 'غياثي',
    },
    street: {
      id: 11600000,
      arDesc: 'غير محدد',
    },
    building: null,
    pobox: '12443',
    mobileNumber: '0508276687',
    mobileNumber2: null,
    homePhone: '028740662',
    workPhone: '028740662',
    fax: null,
    email: null,
  },
  names: {
    fullArabicName: 'سالم صلاح بسام عصام الاحباب',
    firstNameArabic: 'سالم',
    secondNameArabic: 'صلاح',
    thirdNameArabic: 'بسام',
    fourthNameArabic: 'عصام',
    familyNameArabic: 'الاحباب',
    fullEnglishName: 'SALEM SALAH BASSAM ESSAM AL-AHBAB',
    firstNameEnglish: 'SALEM',
    secondNameEnglish: 'SALAH',
    thirdNameEnglish: 'BASSAM',
    fourthNameEnglish: 'ESSAM',
    familyNameEnglish: 'AL-AHBAB',
    tribe: {
      id: 7080,
      arDesc: 'المنصورى',
      enDesc: 'ALMANSOORI',
    },
    firstNameAr: 'سالم',
    firstNameEn: 'SALEM',
    fullNameAr: 'سالم صلاح بسام عصام الاحباب',
    fullNameEn: 'SALEM SALAH BASSAM ESSAM AL-AHBAB',
    lastNameAr: 'الاحباب',
    lastNameEn: 'AL-AHBAB',
  },
};

const expectedResponse = {
  username: '1921197F-DE6B-9723-2374-C6821C4E3943',
  password: '784198505249585',
  firstName: 'SALEM',
  lastName: 'AL-AHBAB',
  fullName: 'SALEM SALAH BASSAM ESSAM AL-AHBAB',
  email: 'adubusiness1@yopmail.com',
  gender: 'Male',
  passport: {
    number: 'RKZN27895',
    expDate: '2030-10-03',
    issuedByTranslatable: {
      en: 'UNITED ARAB EMIRATES',
      ar: 'الإمارات العربية المتحدة',
    },
    placeOfIssue: 'ابوظبى',
    issueDate: '2014-01-28',
  },
  dateOfBirth: '1-7-1985',
  emirate: 'Abu Dhabi',
  location: 'Ghayathi',
  user: {
    cardExpiryDate: '04/10/2030',
    cardHolderSignatureImage: null,
    dateOfBirth: '1-7-1985',
    emirate: 'Abu Dhabi',
    firstNameAr: 'سالم',
    firstNameEn: 'SALEM',
    fullNameAr: 'سالم صلاح بسام عصام الاحباب',
    fullNameEn: 'SALEM SALAH BASSAM ESSAM AL-AHBAB',
    gender: 'Male',
    homeAdressCityDescriptionEn: 'Ghayathi',
    homeAdressEmirateDescriptionEn: 'Abu Dhabi',
    homeAdressPoBox: '12443',
    idn: '784198505249585',
    lastNameAr: 'الاحباب',
    lastNameEn: 'AL-AHBAB',
    location: 'Ghayathi',
    maritalStatus: 'Married',
    mobile: '9715400000001',
    motherFirstNameAr: null,
    motherFirstNameEn: null,
    nationalityEn: 'ARE',
    photo: '',
    residencyExpiryDate: '',
    residencyNumber: '',
    type: 'SOP3',
    originalType: 'SOP3',
    userEmail: 'adubusiness1@yopmail.com',
    userUniqueIdentifier: '1921197F-DE6B-9723-2374-C6821C4E3943',
  },
  hasConsent: null,
};

describe('/takafo/prepareJSDataPayload', () => {
  afterEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
  });

  it('will return correct JS payload if session and icaResponse is correct', () => {
    const preparedUAEData = prepareUAEData(sessionMock, icaResponseMock, transformedResponse);

    const jsPayload = prepareJSDataPayload(icaResponseMock, transformedResponse, preparedUAEData, null);
    let expected = {
      ...expectedResponse,
      user: {
        ...expectedResponse.user,
        cardHolderSignatureImage: '',
        motherFirstNameAr: null,
        motherFirstNameEn: null,
      },
    };
    expect(jsPayload).toEqual(expected);
  });

  it('will return correct JS payload with some null values if icaResponse is not correct', () => {
    const preparedUAEData = prepareUAEData(sessionMock, icaResponseMock, transformedResponse);

    const jsPayload = prepareJSDataPayload(icaResponseMock, null, preparedUAEData, null);

    const result = {
      ...expectedResponse,
      firstName: null,
      lastName: null,
      fullName: null,
      dateOfBirth: null,
      emirate: null,
      location: null,
      passport: null,
      user: {
        ...expectedResponse.user,
        cardHolderSignatureImage: '',
        motherFirstNameAr: null,
        motherFirstNameEn: null,
      },
    };

    expect(jsPayload).toEqual(result);
  });
});
