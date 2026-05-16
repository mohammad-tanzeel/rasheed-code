import { JobPreferencesSectionType } from 'types/profile/jobPreference';
import { formatPayloadForJobPreference } from './formatPayloadForJobPreference';

describe('formatPayloadForJobPreference', () => {
  let jobPreferenceData: JobPreferencesSectionType;
  beforeEach(() => {
    jobPreferenceData = {
      isSavedToDB: false,
      jobTitleId: 0,
      jobTitle: { en: '', ar: '' },
      isWillingToTravel: true,
      height: 0,
      weight: 0,
      availableStartDate: '',
      willingToLearnNewSkillId: 0,
      cities: [],
      industries: [],
      entitySectors: [],
      preferedShifts: [],
      workModes: [],
      workTypes: [],
      otherJobTitles: ['Job Title 1'],
      isMilitaryRelatedJobs: false,
      shiftIds: [],
    };
  });
  it('should return null for already saved data', () => {
    const result = formatPayloadForJobPreference({ ...jobPreferenceData, isSavedToDB: true });
    expect(result).toBeNull();
  });

  describe('when data not saved', () => {
    it('should return data, when no job preference data exhist', () => {
      const result = formatPayloadForJobPreference(jobPreferenceData);
      expect(result).toMatchSnapshot();
    });
    it('should return valid payload, when data not saved', () => {
      jobPreferenceData = {
        ...jobPreferenceData,
        jobTitleId: 10,
        isWillingToTravel: false,
        height: 150,
        weight: 60,
        availableStartDate: '2025-08-31',
        willingToLearnNewSkillId: 100692,
        cities: [
          {
            cityName: {
              en: 'Al Dhar',
              ar: 'الظهر',
            },
            cityId: 100286,
          },
          {
            cityName: {
              en: 'Al Filliyah',
              ar: 'الفلي',
            },
            cityId: 100293,
          },
          {
            cityName: {
              en: 'Al Dhaid',
              ar: 'الذيد',
            },
            cityId: 100344,
          },
        ],
        industries: [
          {
            industryName: {
              en: 'Public administration, Defense & Organization',
              ar: 'الإدارة العامة والدفاع',
            },
            industryId: 100961,
          },
          {
            industryName: {
              en: 'Manufacturing',
              ar: 'التصنيع',
            },
            industryId: 100963,
          },
        ],
        entitySectors: [
          {
            sectorName: {
              en: 'Private company - Abu Dhabi Emirate',
              ar: 'شركة قطاع خاص - إمارة أبوظبي',
            },
            sectorId: 1404,
          },
          {
            sectorName: {
              en: 'Private company - Other Emirates',
              ar: 'شركة قطاع خاص - إمارات أخرى',
            },
            sectorId: 1406,
          },
          {
            sectorName: {
              en: 'Governmental - Semi Government',
              ar: 'حكومي - شبه حكومي',
            },
            sectorId: 1403,
          },
        ],
        preferedShifts: [
          {
            preferedShiftName: {
              en: 'I am open to all shifts',
              ar: 'أنا متقبل لجميع فترات العمل',
            },
            preferedShiftId: 100663,
          },
          {
            preferedShiftName: {
              en: 'I am open to work in flexiable/ changeable shifts',
              ar: 'أفضل العمل بنظام مناوبات مرن',
            },
            preferedShiftId: 100666,
          },
          {
            preferedShiftName: {
              en: 'I prefer to work in the Evening only ',
              ar: 'أفضل العمل في المساء فقط',
            },
            preferedShiftId: 100665,
          },
        ],
        workModes: [
          {
            workModeName: {
              en: 'Hybrid',
              ar: 'مزيج من العمل عن بعد والعمل بالموقع',
            },
            workModeId: 100722,
          },
          {
            workModeName: {
              en: 'On-Site',
              ar: 'فى موقع العمل',
            },
            workModeId: 100720,
          },
          {
            workModeName: {
              en: 'Remote',
              ar: 'عن بعد',
            },
            workModeId: 100721,
          },
        ],
        workTypes: [
          {
            workTypeName: {
              en: 'Freelance',
              ar: 'عمل مستقل',
            },
            workTypeId: 100734,
          },
          {
            workTypeName: {
              en: 'Full time',
              ar: 'دوام كامل',
            },
            workTypeId: 100732,
          },
        ],
        otherJobTitles: [],
        isMilitaryRelatedJobs: true,
      };
      const result = formatPayloadForJobPreference(jobPreferenceData);
      expect(result).toMatchSnapshot();
    });
  });
});
