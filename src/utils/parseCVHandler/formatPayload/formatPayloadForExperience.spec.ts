import { ExperienceType } from 'types/profile/experience';
import { formatPayloadForExperience } from './formatPayloadForExperience';
describe('formatPayloadForJobPreference', () => {
  let data: ExperienceType;
  beforeEach(() => {
    data = {
      isSavedToDB: false,
      experienceSSKey: '74ac6c6c-102b-4d95-96e8-85538d5b7638',
      jobTitleId: 103068,
      jobTitle: {
        en: 'software developer',
        ar: 'مطور برمجيات / مطورة برمجيات',
      },
      otherJobTitle: '',
      levelOfSeniorityId: 101035,
      levelOfSeniority: {
        en: 'Specialist',
        ar: 'أخصائي',
      },
      otherLevelOfSeniority: '',
      primaryJobRole: 'Senior Technical Developer',
      entitySectorId: 1406,
      entitySector: {
        en: 'Private company - Other Emirates',
        ar: 'شركة قطاع خاص - إمارات أخرى',
      },
      entityId: 0,
      entity: {
        en: '',
        ar: '',
      },
      workTypeId: 100732,
      workType: {
        en: 'Full time',
        ar: 'دوام كامل',
      },
      workModeId: 100720,
      workMode: {
        en: 'On-Site',
        ar: 'فى موقع العمل',
      },
      entityCountryId: 100207,
      entityCountry: {
        en: 'India',
        ar: 'الهند',
      },
      entityEmirateId: 0,
      entityEmirate: {
        en: '',
        ar: '',
      },
      entityIndustryId: 100966,
      entityIndustry: {
        en: 'Information, Communication & Transportation',
        ar: 'المعلومات والاتصالات والنقل',
      },
      startDate: '2011-11-01',
      endDate: '2012-05-31',
      reasonForLeaving: '',
      entityCityId: 0,
      entityCity: {
        en: '',
        ar: '',
      },
      otherEntity: 'Hurix Systems Pvt Ltd',
    };
  });
  it('should return null for already saved data', () => {
    const result = formatPayloadForExperience({ ...data, isSavedToDB: true });
    expect(result).toBeNull();
  });
  describe('when data not saved', () => {
    it('should return data, when non uae experience', () => {
      const result = formatPayloadForExperience(data);
      expect(result).toMatchSnapshot();
    });
    it('should return data, when uae experience', () => {
      const result = formatPayloadForExperience({
        ...data,
        jobTitleId: 0,
        otherJobTitle: 'Some Dummy Job Title',
        entityCountryId: 100158,
        entityCountry: {
          en: 'United Arab Emirates',
          ar: 'الإمارات العربية المتحدة',
        },
        entityLocationEmirateId: 100278,
        entityEmirate: {
          en: 'Abu Dhabi Emirate',
          ar: 'إمارة أبوظبي',
        },
        reasonforLeaving: 'Better Opportunities',
        entityLocationCityId: 100325,
        entityCity: {
          en: 'Abu Dhabi',
          ar: 'أبو ظبي',
        },
        otherSeniorityLevel: 'Seniority Level II',
      });
      expect(result).toMatchSnapshot();
    });
  });
});
