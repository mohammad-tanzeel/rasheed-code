import { LOOKUP_TYPES } from 'constants/uep';
import config from 'config/environment/service';
import { CVDataSection, SectionKeys } from 'types/cvParsing';
import ProfileSchema from 'middlewares/schemas/profile';

export const CV_PARSER_CONFIGURATION: Record<SectionKeys, CVDataSection> = {
  skills: {
    api: { endpoint: config.uep.v1.profile.updateSkills, method: 'PUT', validationSchema: ProfileSchema.updateSkills },
  },
  jobExperience: {
    api: {
      endpoint: config.uep.v1.profile.updateJobExperience,
      method: 'PUT',
      validationSchema: ProfileSchema.updateJobExperience,
    },
    overview: {
      endpoint: config.uep.v1.profile.updateJobExperienceOverview,
      method: 'PUT',
      validationSchema: ProfileSchema.updateJobExperienceOverview,
    },
    autoPrimaryKey: {
      get: 'experienceSSKey',
      post: 'experienceSSkey',
    },
    entity: {
      entityId: { getValue: 'entity' },
    },
    lookups: {
      jobTitleId: {
        lookupTypeId: LOOKUP_TYPES.occupations,
        getValue: 'jobTitle',
      },
      seniorityLevelId: {
        lookupTypeId: LOOKUP_TYPES['seniority-level'],
        getId: 'levelOfSeniorityId',
        getValue: 'levelOfSeniority',
      },
      entityIndustryId: {
        lookupTypeId: LOOKUP_TYPES.industries,
        getValue: 'entityIndustry',
      },
      entitySectorId: {
        lookupTypeId: LOOKUP_TYPES['entity-sector'],
        getValue: 'entitySector',
      },
      workTypeId: {
        lookupTypeId: LOOKUP_TYPES['job-type'],
        getValue: 'workType',
      },
      workModeId: {
        lookupTypeId: LOOKUP_TYPES['work-mode'],
        getValue: 'workMode',
      },
      entityCountryId: {
        lookupTypeId: LOOKUP_TYPES.countries,
        getValue: 'entityCountry',
      },
      entityLocationCityId: {
        lookupTypeId: LOOKUP_TYPES.cities,
        getValue: 'entityCity',
      },
      entityLocationEmirateId: {
        lookupTypeId: LOOKUP_TYPES.emirates,
        getValue: 'entityEmirate',
        getId: 'entityEmirateId',
      },
    },
  },
  education: {
    autoPrimaryKey: {
      post: 'educationSSKey',
      get: 'educationSSkey',
    },
    lookups: {
      countryOfEducation: {
        getValue: 'countryOfEducation',
        lookupTypeId: LOOKUP_TYPES.countries,
        getId: 'countryOfEducationId',
      },
      educationLevelId: { getValue: 'educationLevel', lookupTypeId: LOOKUP_TYPES['education-level'] },
      fieldOfStudy: { getValue: 'fieldOfStudy', getId: 'fieldOfStudyId', lookupTypeId: LOOKUP_TYPES['field-of-study'] },
      gradingSystem: {
        getValue: 'gradingSystem',
        getId: 'gradingSystemId',
        lookupTypeId: LOOKUP_TYPES['grading-system'],
      },
      institution: { getValue: 'institution', lookupTypeId: LOOKUP_TYPES.institutes, getId: 'institutionId' },
      specialization: {
        getValue: 'specialization',
        lookupTypeId: LOOKUP_TYPES.specialization,
        getId: 'specializationId',
      },
    },
    documents: {
      certificationCopySSKey: {
        getValue: 'certificateDoc',
      },
    },
    api: {
      endpoint: config.uep.v1.profile.updateEducationInfo,
      method: 'PUT',
      validationSchema: ProfileSchema.updateEducationInfo,
    },
    overview: {
      endpoint: config.uep.v1.profile.updateFullTimeStudent,
      method: 'PUT',
      validationSchema: ProfileSchema.updateFullTimeStudentStatus,
    },
  },
  certificate: {
    api: {
      endpoint: config.uep.v1.profile.updateCertificate,
      method: 'PUT',
      validationSchema: ProfileSchema.updateCertificate,
    },
    overview: {
      endpoint: config.uep.v1.profile.updateHasCertificate,
      method: 'PUT',
      validationSchema: ProfileSchema.updateHasCertificateStatus,
    },
    autoPrimaryKey: {
      get: 'certificateSSKey',
      post: 'certificateSSKey',
    },
    lookups: {
      certificationTitleID: {
        getValue: 'certificationTitle',
        lookupTypeId: LOOKUP_TYPES.certificates,
        getId: 'certificationTitleId',
      },
      certificationTypeID: {
        getValue: 'certificationType',
        lookupTypeId: LOOKUP_TYPES['certificate-types'],
        getId: 'certificationTypeId',
      },
      countryID: {
        getValue: 'country',
        lookupTypeId: LOOKUP_TYPES.countries,
        getId: 'countryId',
      },
      instituteID: {
        getValue: 'institute',
        lookupTypeId: LOOKUP_TYPES.institutes,
        getId: 'instituteId',
      },
    },
    documents: {
      certificationCopyDocumentSSKey: {
        getValue: 'certificationCopy',
      },
    },
  },
  language: {
    api: {
      endpoint: config.uep.v1.profile.updateLanguage,
      method: 'PUT',
      validationSchema: ProfileSchema.updateLanguage,
    },
    autoPrimaryKey: {
      get: 'tempLanguageSSKey',
      post: 'tempLanguageSSKey',
    },
    lookups: {
      languageId: {
        lookupTypeId: LOOKUP_TYPES.languages,
        getValue: 'language',
      },
      levelId: {
        lookupTypeId: LOOKUP_TYPES['language-proficiency'],
        getValue: 'level',
      },
    },
  },
  personalInfo: {
    api: {
      endpoint: config.uep.v1.profile.updatePersonalInfo,
      method: 'PUT',
      validationSchema: ProfileSchema.updatePersonalInfo,
    },
    listOfModifiedKeyChecks: [
      { getPropertyKey: 'aboutMe', modifiedCheckFlagKey: 'isAboutMeModified' },
      { getPropertyKey: 'familyBookId', modifiedCheckFlagKey: 'isFamilyBookIdeModified' },
      { getPropertyKey: 'personalPhoto.fileSSKey', modifiedCheckFlagKey: 'isPersonalPhotoModified' },
    ],
  },
  residenceInfo: {
    api: {
      endpoint: config.uep.v1.profile.updateResidenceInfo,
      method: 'PUT',
      validationSchema: ProfileSchema.updateResidenceInfo,
    },
    lookups: {
      countryId: {
        lookupTypeId: LOOKUP_TYPES.countries,
        getValue: 'country',
      },
      emirateId: {
        lookupTypeId: LOOKUP_TYPES.emirates,
        getValue: 'emirate',
      },
      cityId: {
        lookupTypeId: LOOKUP_TYPES.cities,
        getValue: 'city',
      },
      districtId: {
        lookupTypeId: LOOKUP_TYPES.district,
        getValue: 'district',
      },
    },
    listOfModifiedKeyChecks: [
      { getPropertyKey: 'address', modifiedCheckFlagKey: 'isAddressModified' },
      { getPropertyKey: 'cityId', modifiedCheckFlagKey: 'isCityModified' },
      { getPropertyKey: 'countryId', modifiedCheckFlagKey: 'isCountryModified' },
      { getPropertyKey: 'districtId', modifiedCheckFlagKey: 'isDistrictModified' },
      { getPropertyKey: 'emirateId', modifiedCheckFlagKey: 'isEmirateModified' },
    ],
  },
  contactInfo: {
    api: {
      endpoint: config.uep.v1.profile.updateContactInfo,
      method: 'PUT',
      validationSchema: ProfileSchema.updateContactInfo,
    },
    listOfModifiedKeyChecks: [
      { getPropertyKey: 'linkedInUrl', modifiedCheckFlagKey: 'isLinkedInUrlModified' },
      { getPropertyKey: 'phone2', modifiedCheckFlagKey: 'isPhone2Modified' },
    ],
  },
  additionalInfo: {
    api: {
      endpoint: config.uep.v1.profile.updateAdditionalInformation,
      method: 'PUT',
      validationSchema: ProfileSchema.updateAdditionalInformation,
    },
    documents: {
      nationalServiceEvidenceDocSSKey: {
        getValue: 'nationalServiceEvidenceDoc',
      },
    },
    nonLookups: {
      isEligibleForSSA: {
        getValue: 'isSsaEligibility',
      },
    },
    lookups: {
      maritalStatusID: {
        lookupTypeId: LOOKUP_TYPES['marital-status'],
        getValue: 'maritalStatus',
        getId: 'maritalStatusId',
      },
      nationalServiceStatusID: {
        lookupTypeId: LOOKUP_TYPES['national-service-status'],
        getValue: 'nationalServiceStatus',
      },
      drivingLicenseTypeID: {
        lookupTypeId: LOOKUP_TYPES['driving-license-types'],
        getValue: 'drivingLicenseType',
        getId: 'drivingLicenseTypeId',
      },
      jobSearchDurationID: {
        lookupTypeId: LOOKUP_TYPES['job-search-duration'],
        getValue: 'jobSearchDuration',
        getId: 'jobSearchDurationId',
      },
      militaryServiceGradeID: { lookupTypeId: LOOKUP_TYPES['military-grade'], getValue: 'militaryServiceGrade' },
      disabilityTypeIds: { isMany: true, lookupTypeId: LOOKUP_TYPES['disablity-type'], getValue: 'disabilityType' },
      preferredComChannelIds: {
        isMany: true,
        lookupTypeId: LOOKUP_TYPES['communication-channels'],
        getValue: 'preferredCommunicationChannels',
        formatForGetData: { id: 'communicationChannelId', value: 'channelName' },
      },
    },
  },
  jobPreference: {
    api: {
      endpoint: config.uep.v1.profile.updateJobPreference,
      method: 'PUT',
      validationSchema: ProfileSchema.updateJobPreference,
    },
    lookups: {
      willingToLearnNewSkillsId: {
        lookupTypeId: LOOKUP_TYPES['learn-new-skills'],
        getValue: 'isWillingToLearnNewSkills',
      },
      shiftIds: {
        isMany: true,
        lookupTypeId: LOOKUP_TYPES['work-shift'],
        getValue: 'preferedShifts',
        formatForGetData: { id: 'preferedShiftId', value: 'preferedShiftName' },
      },
      cityIds: {
        isMany: true,
        lookupTypeId: LOOKUP_TYPES.cities,
        getValue: 'cities',
        formatForGetData: { id: 'cityId', value: 'cityName' },
      },
      entitySectorIds: {
        isMany: true,
        lookupTypeId: LOOKUP_TYPES['entity-sector'],
        getValue: 'entitySectors',
        formatForGetData: { id: 'sectorId', value: 'sectorName' },
      },
      industryIds: {
        isMany: true,
        lookupTypeId: LOOKUP_TYPES.industries,
        getValue: 'industries',
        formatForGetData: { id: 'industryId', value: 'industryName' },
      },
      workModeIds: {
        isMany: true,
        lookupTypeId: LOOKUP_TYPES['work-mode'],
        getValue: 'workModes',
        formatForGetData: { id: 'workModeId', value: 'workModeName' },
      },
      workTypeIds: {
        isMany: true,
        lookupTypeId: LOOKUP_TYPES['job-type'],
        getValue: 'workTypes',
        formatForGetData: { id: 'workTypeId', value: 'workTypeName' },
      },
    },
  },
};
