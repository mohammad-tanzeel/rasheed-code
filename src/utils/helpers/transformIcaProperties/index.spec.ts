import { transformIcaPassport, transformIcaDob, transformIcaLocalAddress, transformIcaNames } from '.';

describe('/takafo/transformIcaProperties', () => {
  afterEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
  });

  it('will return transformed passport if passport exists', () => {
    const response = transformIcaPassport({
      number: 'RKZN27895',
      type: {
        id: 1,
        arDesc: 'جواز سفر عادي',
        enDesc: 'ORDINARY PASSPORT',
      },
      issuDate: '2014-01-28',
      expiryDate: '2030-10-04',
      issueCountry: {
        id: 1,
        arDesc: 'الإمارات العربية المتحدة',
        enDesc: 'UNITED ARAB EMIRATES',
      },
      issuePlace: 'ابوظبى',
    });

    expect(response).toEqual({
      number: 'RKZN27895',
      expDate: '2030-10-04',
      issuedByTranslatable: {
        en: 'UNITED ARAB EMIRATES',
        ar: 'الإمارات العربية المتحدة',
      },
      placeOfIssue: 'ابوظبى',
      issueDate: '2014-01-28',
    });
  });

  it('will return null if passport is null', () => {
    const response = transformIcaPassport(null);
    expect(response).toBe(null);
  });

  it('will return passport dates as they are received if they are not in a valid format', () => {
    const response = transformIcaPassport({
      number: 'RKZN27895',
      type: {
        id: 1,
        arDesc: 'جواز سفر عادي',
        enDesc: 'ORDINARY PASSPORT',
      },
      issuDate: 'test',
      expiryDate: 'test',
      issueCountry: {
        id: 1,
        arDesc: 'الإمارات العربية المتحدة',
        enDesc: 'UNITED ARAB EMIRATES',
      },
      issuePlace: 'ابوظبى',
    });

    expect(response).toEqual({
      number: 'RKZN27895',
      expDate: 'test',
      issuedByTranslatable: {
        en: 'UNITED ARAB EMIRATES',
        ar: 'الإمارات العربية المتحدة',
      },
      placeOfIssue: 'ابوظبى',
      issueDate: 'test',
    });
  });

  it('will return undefined issuedByTranslatable en and ar', () => {
    const response = transformIcaPassport({
      number: 'RKZN27895',
      type: {
        id: 1,
        arDesc: 'جواز سفر عادي',
        enDesc: 'ORDINARY PASSPORT',
      },
      issuDate: '2014-01-28',
      expiryDate: '2030-10-04',
      issueCountry: null,
      issuePlace: 'ابوظبى',
    });

    expect(response).toEqual({
      number: 'RKZN27895',
      expDate: '2030-10-04',
      issuedByTranslatable: {
        en: undefined,
        ar: undefined,
      },
      placeOfIssue: 'ابوظبى',
      issueDate: '2014-01-28',
    });
  });

  it('will transform DOB correctly if dob is provided', () => {
    const transformedDob = transformIcaDob('1985-07-01');
    expect(transformedDob).toBe('1-7-1985');
  });

  it('will return dob null if dob is not provided', () => {
    const transformedDob = transformIcaDob(null);
    expect(transformedDob).toBeNull();
  });

  it('will transform ICA names if provided', () => {
    const transformedNames = transformIcaNames({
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
    });

    expect(transformedNames).toEqual({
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
    });
  });

  it('will get and return lastNameEn and lastNameAr from Tribe if familyNameEnglish and familyNameArabic are null', () => {
    const transformedNames = transformIcaNames({
      fullArabicName: 'سالم صلاح بسام عصام الاحباب',
      firstNameArabic: 'سالم',
      secondNameArabic: 'صلاح',
      thirdNameArabic: 'بسام',
      fourthNameArabic: 'عصام',
      familyNameArabic: null,
      fullEnglishName: 'SALEM SALAH BASSAM ESSAM AL-AHBAB',
      firstNameEnglish: 'SALEM',
      secondNameEnglish: 'SALAH',
      thirdNameEnglish: 'BASSAM',
      fourthNameEnglish: 'ESSAM',
      familyNameEnglish: null,
      tribe: {
        id: 7080,
        arDesc: 'المنصورى',
        enDesc: 'ALMANSOORI',
      },
    });

    expect(transformedNames).toEqual({
      fullArabicName: 'سالم صلاح بسام عصام الاحباب',
      firstNameArabic: 'سالم',
      secondNameArabic: 'صلاح',
      thirdNameArabic: 'بسام',
      fourthNameArabic: 'عصام',
      familyNameArabic: null,
      fullEnglishName: 'SALEM SALAH BASSAM ESSAM AL-AHBAB',
      firstNameEnglish: 'SALEM',
      secondNameEnglish: 'SALAH',
      thirdNameEnglish: 'BASSAM',
      fourthNameEnglish: 'ESSAM',
      familyNameEnglish: null,
      tribe: {
        id: 7080,
        arDesc: 'المنصورى',
        enDesc: 'ALMANSOORI',
      },
      firstNameAr: 'سالم',
      firstNameEn: 'SALEM',
      fullNameAr: 'سالم صلاح بسام عصام الاحباب',
      fullNameEn: 'SALEM SALAH BASSAM ESSAM AL-AHBAB',
      lastNameAr: 'المنصورى',
      lastNameEn: 'ALMANSOORI',
    });
  });

  it('will return null city, emirate on localAddress if they do not exist on the response', () => {
    const result = transformIcaLocalAddress({ city: null, emirate: null });
    expect(result).toEqual({
      city: null,
      emirate: null,
    });
  });

  it('will return localAddress null, if its not provided', () => {
    const result = transformIcaLocalAddress(null);
    expect(result).toBeNull();
  });

  it('will return null value transformIcaNames function, if there are no names', () => {
    const result = transformIcaNames(null);
    expect(result).toBeNull();
  });

  it('will return null values on names if they are not provided', () => {
    const result = transformIcaNames({
      fullArabicName: null,
      firstNameArabic: null,
      secondNameArabic: 'صلاح',
      thirdNameArabic: 'بسام',
      fourthNameArabic: 'عصام',
      familyNameArabic: null,
      fullEnglishName: null,
      firstNameEnglish: null,
      secondNameEnglish: 'SALAH',
      thirdNameEnglish: 'BASSAM',
      fourthNameEnglish: 'ESSAM',
      familyNameEnglish: null,
    });

    expect(result).toEqual({
      firstNameAr: null,
      firstNameEn: null,
      fullNameAr: null,
      fullNameEn: null,
      lastNameAr: null,
      lastNameEn: null,
      fullArabicName: null,
      firstNameArabic: null,
      secondNameArabic: 'صلاح',
      thirdNameArabic: 'بسام',
      fourthNameArabic: 'عصام',
      familyNameArabic: null,
      fullEnglishName: null,
      firstNameEnglish: null,
      secondNameEnglish: 'SALAH',
      thirdNameEnglish: 'BASSAM',
      fourthNameEnglish: 'ESSAM',
      familyNameEnglish: null,
    });
  });
});
