import JoiBase from 'joi';
import JoiDate from '@hapi/joi-date';
import {
  EDUCATION_LEVEL_ILLITERATE_ID,
  NATIONAL_SERVICE_STATUS_NOT_APPLICABLE,
  OTHER_INSTITUTE_ID,
  UAE_COUNTRY_ID,
} from 'constants/uep';
const joi = JoiBase.extend(JoiDate);

const fileSchema = joi.object({
  fileId: joi.string().required().messages({
    'any.required': 'msgRequired',
  }),
  fileSSKey: joi.string().required().messages({
    'string.empty': 'msgRequired',
    'any.required': 'msgRequired',
  }),
  fileName: joi.string().required().messages({
    'string.empty': 'msgRequired',
    'any.required': 'msgRequired',
  }),
  fileType: joi.string().optional(),
  size: joi.number().optional(),
  documentTypeId: joi.number().optional(),
});
const updateAdditionalInformation = joi
  .object({
    maritalStatusID: joi.number().required().invalid(0).messages({
      'any.invalid': 'msgRequired',
      'any.required': 'msgRequired',
    }),
    numberOfDependents: joi.number().required().messages({
      'any.required': 'msgRequired',
    }),
    nationalServiceStatusID: joi.number().required().invalid(0).messages({
      'any.invalid': 'msgRequired',
      'any.required': 'msgRequired',
    }),
    militaryServiceGradeID: joi.number().optional(),
    nationalServiceEvidenceDocSSKey: joi
      .alternatives()
      .try(joi.string().trim().min(1).required(), fileSchema)
      .optional()
      .messages({
        'string.empty': 'msgRequired',
        'alternatives.match': 'msgRequired',
      }),
    drivingLicenseTypeID: joi.number().required().invalid(0).messages({
      'any.invalid': 'msgRequired',
      'any.required': 'msgRequired',
    }),
    isPOD: joi.boolean().valid(true, false).optional(),
    podCardNumber: joi.string().optional(),
    isEligibleForSSA: joi.boolean().valid(true, false).required().messages({
      'any.required': 'msgRequired',
    }),
    jobSearchDurationID: joi.number().required().invalid(0).messages({
      'any.invalid': 'msgRequired',
      'any.required': 'msgRequired',
    }),
    isStayUpdatedWithJobs: joi.boolean().valid(true, false).required().messages({
      'any.required': 'msgRequired',
    }),
    disabilityTypeIds: joi.array().items(joi.number().required().strict()).min(1).optional(),
    preferredComChannelIds: joi.array().items(joi.number().required().strict()).min(1).required().messages({
      'array.min': 'msgRequired',
      'any.required': 'msgRequired',
      'array.includesRequiredUnknowns': 'msgRequired',
    }),
    isInterestedInJobs: joi.boolean().valid(true, false).required().messages({
      'any.required': 'msgRequired',
    }),
    notApplicableReason: joi.string().trim().min(1).when('nationalServiceStatusID', {
      is: NATIONAL_SERVICE_STATUS_NOT_APPLICABLE,
      then: joi.required(),
      otherwise: joi.optional(),
    }),
  })
  .messages({
    'object.missing': 'msgRequired', // Custom message when neither is present
  });

const updateCertificate = joi.object({
  certificateSSKey: joi.string().optional(),
  certificationTitleID: joi.number().required().invalid(0).messages({
    'any.invalid': 'msgRequired',
    'any.required': 'msgRequired',
  }),
  otherCertificationTitle: joi.string().optional(),
  certificationTypeID: joi.number().required().invalid(0).messages({
    'any.invalid': 'msgRequired',
    'any.required': 'msgRequired',
  }),
  completionDate: joi.date().format('YYYY-MM-DD').raw().required().messages({
    'any.invalid': 'msgRequired',
    'any.required': 'msgRequired',
  }),
  doesThisCertificateExpire: joi.boolean().valid(true, false).required().messages({
    'any.required': 'msgRequired',
  }),
  expiryDate: joi.date().format('YYYY-MM-DD').raw().optional(),
  certificateScore: joi.string().optional(),
  instituteID: joi.number().required().invalid(0).messages({
    'any.invalid': 'msgRequired',
    'any.required': 'msgRequired',
  }),
  otherInstitute: joi.string().when('instituteID', {
    is: OTHER_INSTITUTE_ID,
    then: joi.required().messages({ 'any.required': 'msgRequired' }),
    otherwise: joi.optional(),
  }),
  countryID: joi.number().required().invalid(0).messages({
    'any.invalid': 'msgRequired',
    'any.required': 'msgRequired',
  }),
  certificationCopyDocumentSSKey: joi
    .alternatives()
    .try(joi.string().trim().min(1).required(), fileSchema)
    .required()
    .messages({
      'string.empty': 'msgRequired',
      'alternatives.match': 'msgRequired',
    }),
});

const deleteCertificate = joi.object({
  ssKey: joi.string().required().messages({
    'any.required': 'msgRequired',
    'string.empty': 'msgRequired',
  }),
});

const updateContactInfo = joi.object({
  phone2: joi.string().optional().allow(''),
  linkedInUrl: joi
    .string()
    .allow(null, '')
    .optional()
    .pattern(/^https:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+\/?$/)
    .message('msgInvalidLinkedInUrl'),
});

const updateEducationInfo = joi
  .object({
    educationSSKey: joi.string().optional(),
    educationLevelId: joi.number().required().invalid(0).messages({
      'any.invalid': 'msgRequired',
      'any.required': 'msgRequired',
    }),
    fieldOfStudy: joi.number().when('educationLevelId', {
      is: EDUCATION_LEVEL_ILLITERATE_ID,
      then: joi.optional(),
      otherwise: joi.required().invalid(0).messages({
        'any.invalid': 'msgRequired',
        'any.required': 'msgRequired',
      }),
    }),
    specialization: joi.number().optional(),
    countryOfEducation: joi.number().when('educationLevelId', {
      is: EDUCATION_LEVEL_ILLITERATE_ID,
      then: joi.optional(),
      otherwise: joi.required().invalid(0).messages({
        'any.invalid': 'msgRequired',
        'any.required': 'msgRequired',
      }),
    }),
    institution: joi.number().when('educationLevelId', {
      is: EDUCATION_LEVEL_ILLITERATE_ID,
      then: joi.optional(),
      otherwise: joi.required().invalid(0).messages({
        'any.invalid': 'msgRequired',
        'any.required': 'msgRequired',
      }),
    }),
    graduationDate: joi
      .date()
      .format('YYYY-MM-DD')
      .when('educationLevelId', {
        is: EDUCATION_LEVEL_ILLITERATE_ID,
        then: joi.optional(),
        otherwise: joi.required().messages({
          'any.required': 'msgRequired',
        }),
      }),
    gradingSystem: joi.number().when('educationLevelId', {
      is: EDUCATION_LEVEL_ILLITERATE_ID,
      then: joi.optional(),
      otherwise: joi.required().invalid(0).messages({
        'any.invalid': 'msgRequired',
        'any.required': 'msgRequired',
      }),
    }),
    score: joi.string().when('educationLevelId', {
      is: EDUCATION_LEVEL_ILLITERATE_ID,
      then: joi.optional(),
      otherwise: joi.required().messages({
        'any.invalid': 'msgRequired',
        'any.required': 'msgRequired',
        'string.empty': 'msgRequired',
      }),
    }),
    certificationCopySSKey: joi.when('educationLevelId', {
      is: EDUCATION_LEVEL_ILLITERATE_ID,
      then: joi.optional(),
      otherwise: joi.alternatives().try(joi.string().trim().min(1).required(), fileSchema).required().messages({
        'string.empty': 'msgRequired',
        'alternatives.match': 'msgRequired',
      }),
    }),
    scholarshipDetails: joi.string().optional().allow(''),
    extracurricularDetails: joi.string().optional().allow(''),
    otherInstitute: joi.string().optional(),
  })
  .custom((value: any, helpers: any) => {
    if (value.educationLevelId === 100778) {
      const allowedKeys = ['educationLevelId', 'educationSSKey'];
      // eslint-disable-next-line security/detect-object-injection
      const extraKeys = Object.keys(value).filter((k) => !allowedKeys.includes(k) && value[k] !== undefined);
      if (extraKeys.length > 0) {
        return helpers.error('object.allowOnlyEducationLevel');
      }
    }
    return value;
  })
  .messages({
    'object.allowOnlyEducationLevel': 'Only educationLevelId is allowed when educationLevel is Illiterate',
  });

const deleteEducationInfo = joi.object({
  ssKey: joi.string().required().messages({
    'any.required': 'msgRequired',
    'string.empty': 'msgNotAllowedEmpty',
  }),
});

const updateJobExperience = joi
  .object({
    hasExperience: joi.boolean().optional(),
    jobExperience: joi
      .object({
        experienceSSkey: joi.string().optional(),
        jobTitleId: joi.number().optional(),
        otherJobTitle: joi.string().optional(),
        seniorityLevelId: joi.number().required().messages({
          'any.required': 'msgRequired',
        }),
        otherSeniorityLevel: joi.string().optional(),
        primaryJobRole: joi.string().required().messages({
          'any.required': 'msgRequired',
          'string.empty': 'msgNotAllowedEmpty',
        }),
        entityIndustryId: joi.number().required().messages({
          'any.required': 'msgRequired',
        }),
        entitySectorId: joi.number().required().messages({
          'any.required': 'msgRequired',
        }),
        entityId: joi.number().optional(),
        otherEntity: joi.string().max(200).optional(),
        workTypeId: joi.number().required().messages({
          'any.required': 'msgRequired',
        }),
        workModeId: joi.number().required().messages({
          'any.required': 'msgRequired',
        }),
        entityCountryId: joi.number().required().messages({
          'any.required': 'msgRequired',
        }),
        entityLocationEmirateId: joi
          .number()
          .invalid(0)
          .when('entityCountryId', {
            is: UAE_COUNTRY_ID,
            then: joi.required().messages({ 'any.required': 'msgRequired' }),
            otherwise: joi.optional(),
          })
          .messages({
            'any.invalid': 'msgRequired',
            'any.required': 'msgRequired',
          }),
        entityLocationCityId: joi
          .number()
          .invalid(0)
          .when('entityCountryId', {
            is: UAE_COUNTRY_ID,
            then: joi.required().messages({ 'any.required': 'msgRequired' }),
            otherwise: joi.optional(),
          })
          .messages({
            'any.invalid': 'msgRequired',
            'any.required': 'msgRequired',
          }),
        startDate: joi.date().format('YYYY-MM-DD').required().messages({
          'any.required': 'msgRequired',
        }),
        endDate: joi.date().format('YYYY-MM-DD').required().messages({
          'any.required': 'msgRequired',
        }),
        reasonforLeaving: joi.string().optional(),
      })
      .xor('jobTitleId', 'otherJobTitle'),
  })
  .optional()
  .xor('hasExperience', 'jobExperience');

const deleteJobExperience = joi.object({
  ssKey: joi.string().required().messages({
    'any.required': 'msgRequired',
    'string.empty': 'msgNotAllowedEmpty',
  }),
});

const updateJobPreference = joi.object({
  jobTitleId: joi.number().optional(),
  otherJobTitles: joi.array().items(joi.string().required().strict()).min(1).optional(),
  entitySectorIds: joi.array().items(joi.number().required().strict()).optional(),
  isWillingtoTravel: joi.boolean().required().messages({
    'any.required': 'msgRequired',
  }),
  isMilitaryRelatedJob: joi.boolean().required().messages({
    'any.required': 'msgRequired',
  }),
  weight: joi.number().when('isMilitaryRelatedJob', {
    is: true,
    then: joi.required().messages({
      'any.required': 'msgRequired',
    }),
    otherwise: joi.optional(),
  }),
  height: joi.number().when('isMilitaryRelatedJob', {
    is: true,
    then: joi.required().messages({
      'any.required': 'msgRequired',
    }),
    otherwise: joi.optional(),
  }),
  willingToLearnNewSkillsId: joi.number().required().invalid(0).messages({
    'any.required': 'msgRequired',
    'any.invalid': 'msgRequired',
  }),
  availableStartDate: joi.string().optional(),
  cityIds: joi.array().items(joi.number().required().invalid(0).strict()).optional(),
  industryIds: joi.array().items(joi.number().required().invalid(0).strict()).optional(),
  shiftIds: joi.array().items(joi.number().required().invalid(0).strict()).required().messages({
    'any.required': 'msgRequired',
    'any.invalid': 'msgRequired',
  }),
  workModeIds: joi.array().items(joi.number().required().invalid(0).strict()).optional(),
  workTypeIds: joi.array().items(joi.number().required().invalid(0).strict()).optional(),
});

const updateLanguage = joi.object({
  languageId: joi.number().required().messages({
    'any.required': 'msgRequired',
  }),
  levelId: joi.number().required().messages({
    'any.required': 'msgRequired',
  }),
  hasCertificate: joi.boolean().valid(true, false).optional(),
  tempLanguageSSKey: joi.string().optional(),
});

const deleteLanguage = joi.object({
  ssKey: joi.string().required().messages({
    'any.required': 'msgRequired',
    'string.empty': 'msgNotAllowedEmpty',
  }),
});

const updatePersonalInfo = joi.object({
  aboutMe: joi.string().max(2500).optional().allow(''),
  familyBookId: joi.string().max(15).optional().messages({
    'any.required': 'msgRequired',
    'string.empty': 'msgRequired',
  }),
  personalPhoto: joi
    .alternatives()
    .try(
      joi.string().trim().min(1).messages({
        'any.required': 'msgRequired',
        'string.empty': 'msgRequired',
      }),
      fileSchema,
    )
    .optional(),
});

const updateResidenceInfo = joi.object({
  countryId: joi.number().required().invalid(0).messages({
    'any.required': 'msgRequired',
    'any.invalid': 'msgRequired',
  }),
  emirateId: joi
    .number()
    .invalid(0)
    .when('countryId', {
      is: UAE_COUNTRY_ID,
      then: joi.required().messages({ 'any.required': 'msgRequired' }),
      otherwise: joi.optional(),
    })
    .messages({
      'any.invalid': 'msgRequired',
    }),
  cityId: joi
    .number()
    .invalid(0)
    .when('countryId', {
      is: UAE_COUNTRY_ID,
      then: joi.required().messages({ 'any.required': 'msgRequired' }),
      otherwise: joi.optional(),
    })
    .messages({
      'any.invalid': 'msgRequired',
    }),
  districtId: joi.number().invalid(0).optional().messages({
    'any.invalid': 'msgRequired',
  }),
  address: joi.string().max(200).optional(),
});

const updateSkills = joi.object({
  skillIds: joi.array().items(joi.number().required().strict()).min(1).optional(),
  skills: joi
    .array()
    .items({
      id: joi.number().required().strict(),
      en: joi.string().required().messages({
        'any.required': 'msgRequired',
      }),
      ar: joi.string().required().messages({
        'any.required': 'msgRequired',
      }),
    })
    .min(1)
    .optional(),
});

const updateFullTimeStudentStatus = joi.object({
  isFullTimeStudent: joi.boolean().required().messages({
    'any.required': 'msgRequired',
  }),
});

const updateJobExperienceOverview = joi.object({
  cvSSKey: joi.string().required().messages({
    'any.required': 'msgRequired',
  }),
  isCVDataExtractionRequired: joi.boolean().optional(),
});

const updateHasCertificateStatus = joi.object({
  hasCertificate: joi.boolean().required().messages({
    'any.required': 'msgRequired',
  }),
});

export default {
  updateAdditionalInformation,
  updateCertificate,
  deleteCertificate,
  updateContactInfo,
  updateEducationInfo,
  deleteEducationInfo,
  updateJobExperience,
  deleteJobExperience,
  updateJobPreference,
  updateLanguage,
  deleteLanguage,
  updatePersonalInfo,
  updateResidenceInfo,
  updateSkills,
  updateFullTimeStudentStatus,
  updateJobExperienceOverview,
  updateHasCertificateStatus,
};
