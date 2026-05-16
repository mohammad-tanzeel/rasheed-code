import { IcaResponseData } from 'utils/types';

const localAddressMock = {
  emirate: {
    id: 1,
    arDesc: 'أبو ظبي',
    enDesc: 'ABU DHABI',
  },
  city: {
    id: 5,
    arDesc: 'غياثي',
    enDesc: 'GHAYATHI',
  },
  area: {
    id: 11600116,
    arDesc: 'غياثي',
  },
  street: {
    id: 11600000,
    arDesc: 'غير محدد',
  },
  building: '',
  pobox: '12443',
  mobileNumber: '0508276687',
  mobileNumber2: '',
  homePhone: '028740662',
  workPhone: '028740662',
  fax: '',
  email: '',
};

export const icaResponseMock: IcaResponseData = {
  status: 'success',
  data: {
    unifiedNumber: 108783,
    identityCard: {
      number: 784198505249585,
      issuDate: '2012-01-17T09:53:47',
      expiryDate: '2030-10-04T00:00:00',
    },
    nationality: {
      id: 1,
      arDesc: 'الإمارات العربية المتحدة',
      enDesc: 'UNITED ARAB EMIRATES',
    },
    personName: {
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
    },
    khulasitQaidNumber: '102/2819',
    familyBookNumber: '345471',
    edbarahNumber: '123',
    gender: {
      id: 1,
      arDesc: 'ذكر',
      enDesc: 'MALE',
    },
    dateOfBirth: '1985-07-01T00:00:00',
    countryOfBirth: {
      id: 1,
      arDesc: 'الإمارات العربية المتحدة',
      enDesc: 'UNITED ARAB EMIRATES',
    },
    emirateOfBirth: {
      id: 1,
      arDesc: 'أبو ظبي',
      enDesc: 'ABU DHABI',
    },
    cityOfBirth: {
      id: 1,
      arDesc: 'مدينة أبو ظبي',
      enDesc: 'ABU DHABI CITY',
    },
    placeOfBirthAr: 'غياثى',
    placeOfBirthEn: 'GHAYATHI',
    maritalStatus: {
      id: 2,
      arDesc: 'متزوج',
      enDesc: 'MARRIED',
    },
    religion: {
      id: 1,
      arDesc: 'الإسلام',
      enDesc: 'ISLAM',
    },
    passport: {
      number: 'RKZN27895',
      type: {
        id: 1,
        arDesc: 'جواز سفر عادي',
        enDesc: 'ORDINARY PASSPORT',
      },
      issuDate: '2014-01-29T00:00:00',
      expiryDate: '2030-10-04T00:00:00',
      issueCountry: {
        id: 1,
        arDesc: 'الإمارات العربية المتحدة',
        enDesc: 'UNITED ARAB EMIRATES',
      },
      issuePlace: 'ابوظبى',
    },
    immigrationFile: {
      status: {
        enDesc: '',
      },
      department: '',
      type: '',
      issuDate: '',
      expiryDate: '',
    },
    occupation: {
      id: 15914,
      arDesc: 'موظف',
      enDesc: 'EMPLOYEE',
    },
    motherNameAr: 'انيس',
    motherNameEn: 'ANEES',
    addresses: {
      address: {
        localAddress: localAddressMock,
      },
    },
    allAddresses: [
      {
        localAddress: localAddressMock,
      },
    ],
    qualification: {
      country: {
        id: 5,
        arDesc: 'غياثي',
        enDesc: 'UAE',
      },
      specialization: {
        id: 5,
        arDesc: 'غياثي',
        enDesc: 'specialization',
      },
    },
    familyCount: 4,
    familyMaleCount: 3,
    familyFemaleCount: 1,
  },
};
