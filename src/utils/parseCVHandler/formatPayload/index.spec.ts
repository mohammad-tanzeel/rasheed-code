import { CV_PARSER_SECTIONS } from 'types/cvParsing';
import { EducationSectionType } from 'types/profile/education';
import { formatPayloadForCVParsing } from './';

describe('parseCVHandler/formatPayload', () => {
  describe('formatPayloadForCVParsing', () => {
    it('should return null for already saved data', () => {
      const sectionData = {
        isSavedToDB: true,
        skills: [{ id: 1, name: 'JavaScript' }],
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.SKILLS, sectionData, {
        primaryKeyIdForGet: 'skillSSKey',
      });

      expect(result).toBeNull();
    });

    it('should format skills section correctly', () => {
      const sectionData = {
        isSavedToDB: false,
        skills: [
          { id: 1, name: 'JavaScript' },
          { id: 2, name: 'TypeScript' },
          { id: 3, name: 'React' },
        ],
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.SKILLS, sectionData, {
        primaryKeyIdForGet: 'skillSSKey',
      });

      expect(result).toEqual({
        skillIds: [1, 2, 3],
      });
    });

    it('should format basic personal info section correctly', () => {
      const sectionData = {
        isSavedToDB: false,
        familyBookId: '12345',
        aboutMe: 'Experienced developer',
        personalPhoto: {
          fileSSKey: 'photo123',
          fileName: 'profile.jpg',
        },
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.BASIC, sectionData, {
        primaryKeyIdForGet: 'personalInfoSSKey',
      });

      expect(result).toEqual({
        familyBookId: '12345',
        aboutMe: 'Experienced developer',
        personalPhoto: 'photo123',
      });
    });

    it('should handle empty familyBookId in basic info', () => {
      const sectionData = {
        isSavedToDB: false,
        familyBookId: '   ',
        aboutMe: 'Developer',
        personalPhoto: null,
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.BASIC, sectionData, {
        primaryKeyIdForGet: 'personalInfoSSKey',
      });

      expect(result).toEqual({
        aboutMe: 'Developer',
      });
    });

    it('should format residence info section correctly', () => {
      const sectionData = {
        isSavedToDB: false,
        countryId: 1,
        emirateId: 2,
        cityId: 3,
        districtId: 4,
        address: 'Street 123',
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.RESIDENCE, sectionData, {
        primaryKeyIdForGet: 'residenceSSKey',
      });

      expect(result).toEqual({
        countryId: 1,
        emirateId: 2,
        cityId: 3,
        districtId: 4,
        address: 'Street 123',
      });
    });

    it('should format contact info section correctly', () => {
      const sectionData = {
        isSavedToDB: false,
        phone2: '+971501234567',
        linkedInUrl: 'https://linkedin.com/in/johndoe',
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.CONTACT, sectionData, {
        primaryKeyIdForGet: 'contactSSKey',
      });

      expect(result).toEqual({
        phone2: '+971501234567',
        linkedInUrl: 'https://linkedin.com/in/johndoe',
      });
    });

    it('should format additional info section correctly', () => {
      const sectionData = {
        isSavedToDB: false,
        maritalStatusId: 1,
        numberOfDependents: 2,
        nationalServiceStatus: {
          statusId: 1,
          gradeId: 2,
          nationalServiceEvidenceDoc: { fileSSKey: 'doc123' },
          notApplicableReason: 'Medical exemption',
        },
        drivingLicenseTypeId: 3,
        isPOD: true,
        podCardNumber: 'POD123',
        jobSearchDurationId: 4,
        isSsaEligibility: true,
        isStayUpdatedWithJobs: true,
        preferredCommunicationChannels: [{ communicationChannelId: 1 }, { communicationChannelId: 2 }],
        disabilityType: [{ disabilityTypeId: 1 }, { disabilityTypeId: 2 }],
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.ADDITIONAL_INFO, sectionData, {
        primaryKeyIdForGet: 'additionalInfoSSKey',
      });

      expect(result).toEqual({
        maritalStatusID: 1,
        numberOfDependents: 2,
        nationalServiceStatusID: 1,
        militaryServiceGradeID: 2,
        drivingLicenseTypeID: 3,
        isPOD: true,
        podCardNumber: 'POD123',
        disabilityTypeIds: [1, 2],
        isEligibleForSSA: true,
        jobSearchDurationID: 4,
        isStayUpdatedWithJobs: true,
        preferredComChannelIds: [1, 2],
        isInterestedInJobs: true,
        notApplicableReason: 'Medical exemption',
      });
    });
    it('should format additional info section correctly', () => {
      const sectionData = {
        isSavedToDB: false,
        maritalStatusId: 1,
        numberOfDependents: 2,
        nationalServiceStatus: {
          statusId: 1,
          gradeId: 2,
          nationalServiceEvidenceDoc: { fileSSKey: 'doc123' },
        },
        drivingLicenseTypeId: 3,
        isPOD: true,
        podCardNumber: 'POD123',
        jobSearchDurationId: 4,
        isSsaEligibility: true,
        isStayUpdatedWithJobs: true,
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.ADDITIONAL_INFO, sectionData, {
        primaryKeyIdForGet: 'additionalInfoSSKey',
      });

      expect(result).toMatchSnapshot();
    });
    it('should format experience section correctly', () => {
      const sectionData = {
        isSavedToDB: false,
        items: {
          exp1: {
            isSavedToDB: false,
            jobTitleId: 1,
            seniorityLevelId: 2,
            entityId: 3,
            experienceSSKey: 'exp1',
          },
          exp2: {
            isSavedToDB: true,
            jobTitleId: 4,
            seniorityLevelId: 5,
            entityId: 6,
            experienceSSKey: 'exp2',
          },
        },
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.EXPERIENCE, sectionData, {
        primaryKeyIdForGet: 'experienceSSKey',
      });

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('exp1');
      expect(result[0].data).toBeDefined();
    });
    it('should format experience section correctly when no experience', () => {
      const sectionData = {
        isSavedToDB: false,
        items: {},
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.EXPERIENCE, sectionData, {
        primaryKeyIdForGet: 'experienceSSKey',
      });

      expect(result).toMatchSnapshot();
    });
    it('should format experience section correctly when CV', () => {
      const sectionData = {
        isSavedToDB: false,
        items: {},
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.EXPERIENCE, sectionData, {
        isOverview: true,
      });

      expect(result).toMatchSnapshot();
    });
    it('should format education section correctly', () => {
      const sectionData = {
        isSavedToDB: false,
        items: {
          edu1: {
            isSavedToDB: false,
            educationLevelId: 1,
            institutionId: 2,
            educationSSkey: 'edu1',
          },
        },
        isFullTimeStudent: true,
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.EDUCATION, sectionData, {
        primaryKeyIdForGet: 'educationSSkey',
      });

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('edu1');
    });

    it('should format education overview correctly', () => {
      const sectionData: EducationSectionType = {
        isSavedToDB: false,
        items: {},
        isFullTimeStudent: false,
        isFulltimeStudentUpdated: false,
      };

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.EDUCATION, sectionData, {
        primaryKeyIdForGet: 'educationSSkey',
        isOverview: true,
      });

      expect(result).toBeUndefined();
    });
    it('should format education overview correctly', () => {
      const sectionData: EducationSectionType = {
        isSavedToDB: false,
        items: {},
        isFullTimeStudent: false,
        isFulltimeStudentUpdated: true,
      };

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.EDUCATION, sectionData, {
        primaryKeyIdForGet: 'educationSSkey',
        isOverview: true,
      });

      expect(result).toEqual({
        isFullTimeStudent: false,
      });
    });
    it('should format certificate section correctly', () => {
      const sectionData = {
        isSavedToDB: false,
        items: {
          cert1: {
            isSavedToDB: false,
            certificationTitleID: 1,
            certificationTypeID: 2,
            certificateSSKey: 'cert1',
          },
        },
        hasCertificate: true,
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.CERTIFICATE, sectionData, {
        primaryKeyIdForGet: 'certificateSSKey',
      });

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('cert1');
    });

    it('should format certificate overview correctly', () => {
      const sectionData = {
        isSavedToDB: false,
        items: {},
        hasCertificate: true,
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.CERTIFICATE, sectionData, {
        primaryKeyIdForGet: 'certificateSSKey',
        isOverview: true,
      });

      expect(result).toEqual({
        hasCertificate: true,
      });
    });

    it('should format language section correctly', () => {
      const sectionData = {
        isSavedToDB: false,
        items: {
          lang1: {
            isSavedToDB: false,
            languageId: 1,
            levelId: 2,
            hasCertificate: true,
            tempLanguageSSKey: 'lang1',
          },
          lang2: {
            isSavedToDB: true,
            languageId: 3,
            levelId: 4,
            hasCertificate: false,
            tempLanguageSSKey: 'lang2',
          },
        },
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.LANGUAGE, sectionData, {
        primaryKeyIdForGet: 'tempLanguageSSKey',
      });

      expect(result).toHaveLength(1);
      expect(result[0].data).toEqual({
        languageId: 1,
        levelId: 2,
        hasCertificate: true,
      });
      expect(result[0].id).toBe('lang1');
    });

    it('should return empty array when no unsaved items exist', () => {
      const sectionData = {
        isSavedToDB: false,
        items: {
          exp1: {
            isSavedToDB: true,
            jobTitleId: 1,
            experienceSSKey: 'exp1',
          },
        },
      } as any;

      const result = formatPayloadForCVParsing(CV_PARSER_SECTIONS.EXPERIENCE, sectionData, {
        primaryKeyIdForGet: 'experienceSSKey',
      });

      expect(result).toEqual([]);
    });
  });
});
