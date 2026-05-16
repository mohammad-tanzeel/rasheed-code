import { CertificateType } from 'types/profile/certificate';
import { formatPayloadForCertificate } from './formatPayloadForCertificate';

describe('formatPayloadForCertificate', () => {
  let data: CertificateType;
  beforeEach(() => {
    data = {
      isSavedToDB: false,
      certificateSSKey: 'd15df179-fd2c-4833-884b-b126b3df7359',
      certificationTitleId: 100792,
      certificationTitle: {
        en: 'ASE - Automobile Parts Specialist',
        ar: 'ASE - أخصائي قطع غيار السيارات',
      },
      otherCertificationTitle: '',
      certificationTypeId: 100790,
      certificationType: {
        en: 'Academic',
        ar: 'أكاديمي',
      },
      completionDate: '2025-07-15',
      doesExpires: false,
      expiryDate: '1900-01-01',
      certificateScore: '',
      instituteId: 118240,
      institute: {
        en: 'ABU DHABI HOSPITALITY ACADEMY – LES ROCHES',
        ar: 'Les Roches - أكاديمية أبوظبي للضيافة',
      },
      otherInstitute: '',
      countryId: 100019,
      country: {
        en: 'Anguilla',
        ar: 'أنغيلا',
      },
      certificationCopy: {
        fileId: '',
        fileSSKey: '',
        fileName: '',
        size: 0,
      },
    };
  });
  it('should return null for already saved data', () => {
    const result = formatPayloadForCertificate({ ...data, isSavedToDB: true });
    expect(result).toBeNull();
  });

  describe('when data not saved', () => {
    it('should return data, default payload', () => {
      const result = formatPayloadForCertificate(data);
      expect(result).toMatchSnapshot();
    });
    it('should return data, when otherCertificationTitle, certificateScore,otherInstitute is set', () => {
      const result = formatPayloadForCertificate({
        ...data,
        otherCertificationTitle: 'Sample Certification Title',
        certificateScore: '95',
        otherInstitute: 'Sample Other Institute',
        certificationCopy: '123',
      });
      expect(result).toMatchSnapshot();
    });
  });
});
