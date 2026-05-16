import { toTitleCase } from 'utils';
import {
  IcaResponseDataAddress,
  IcaResponseDataPassport,
  IcaTransformedResponseDataPassport,
  IcaTransformedResponseDataNames,
  IcaTransformedResponseDataLocalAddress,
} from 'utils/types';

export const transformIcaPassport = (passport: IcaResponseDataPassport | null) => {
  if (passport) {
    const expDate = passport.expiryDate ? Date.parse(passport.expiryDate) : null;
    const issueDate = passport.issuDate ? Date.parse(passport.issuDate) : null;
    let transformed: IcaTransformedResponseDataPassport = {
      number: passport.number,
      expDate:
        passport.expiryDate && expDate && !isNaN(expDate)
          ? new Date(passport.expiryDate).toISOString().slice(0, 10)
          : passport.expiryDate,
      issuedByTranslatable: {
        en: passport.issueCountry?.enDesc,
        ar: passport.issueCountry?.arDesc,
      },
      placeOfIssue: passport.issuePlace,
      issueDate:
        passport.issuDate && issueDate && !isNaN(issueDate)
          ? new Date(passport.issuDate).toISOString().slice(0, 10)
          : passport.issuDate,
    };
    return transformed;
  } else {
    return null;
  }
};

// DOB(date of birth)
export const transformIcaDob = (dob: string | null) => {
  let dobUpdated = dob;

  if (dob) {
    const auxiliary = new Date(dob);
    const [date, month, year] = [auxiliary.getDate(), auxiliary.getMonth() + 1, auxiliary.getFullYear()];
    dobUpdated = `${date}-${month}-${year}`;
  }

  return dobUpdated || null;
};

export const transformIcaLocalAddress = (localAddress: IcaResponseDataAddress | null) => {
  let updatedLocalAddress: IcaTransformedResponseDataLocalAddress = {};

  if (localAddress) {
    updatedLocalAddress.city = localAddress.city?.enDesc ? toTitleCase(localAddress.city.enDesc) : null;
    updatedLocalAddress.emirate = localAddress.emirate?.enDesc ? toTitleCase(localAddress.emirate.enDesc) : null;
  }

  return localAddress ? updatedLocalAddress : null;
};

export const transformIcaNames = (names: IcaTransformedResponseDataNames | null) => {
  let updatedNames: IcaTransformedResponseDataNames = { ...names };

  if (names) {
    updatedNames.firstNameAr = updatedNames?.firstNameArabic || null;
    updatedNames.firstNameEn = updatedNames?.firstNameEnglish || null;

    updatedNames.fullNameAr = updatedNames?.fullArabicName || null;
    updatedNames.fullNameEn = updatedNames?.fullEnglishName || null;

    if (updatedNames.familyNameEnglish || updatedNames.familyNameArabic) {
      updatedNames.lastNameAr = updatedNames?.familyNameArabic || null;
      updatedNames.lastNameEn = updatedNames?.familyNameEnglish || null;
    } else {
      updatedNames.lastNameAr = updatedNames?.tribe?.arDesc || null;
      updatedNames.lastNameEn = updatedNames?.tribe?.enDesc || null;
    }
  }

  return names ? updatedNames : null;
};
