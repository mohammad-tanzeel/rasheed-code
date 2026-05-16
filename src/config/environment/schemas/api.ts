import joi from '@hapi/joi';

export const apiSchema = joi
  .object({
    SERVICE_API_BASE_URL: joi.string().required(),
    SERVICE_API_ENDPOINT: joi.string().required(),
    SERVICE_API_ENDPOINT_GET_TOKEN: joi.string().required(),
    SERVICE_API_ENDPOINT_CHECK_TRADE_NAME: joi.string().required(),
    SERVICE_API_ENDPOINT_SUBMIT_TRADE_NAME: joi.string().required(),
    SERVICE_API_ENDPOINT_SUBMIT_LICENSE: joi.string().required(),
    // ADCD Endpoints
    SERVICE_API_ADCD_GET_APPLICATION_STATUS: joi.string().required(),
    // ICA Endpoints
    SERVICE_API_ICA_GET_PERSON_PROFILE: joi.string().required(),
    SERVICE_API_ICA_GET_PERSON_INQUIRY: joi.string().required(),
    SERVICE_API_TAWTHEEQ_GET_TAWTHEEQ_LIST: joi.string().required(),
    // UEP Endpoints
    SERVICE_API_UEP_AUTH_V1_GET_ACCESS_TOKEN: joi.string().required(),
    SERVICE_API_UEP_AUTH_V1_SAVE_USER_DETAILS: joi.string().required(),

    SERVICE_API_UEP_JOB_V1_GET_JOB_DETAILS: joi.string().required(),
    SERVICE_API_UEP_JOB_V1_GET_JOBS: joi.string().required(),
    SERVICE_API_UEP_JOB_V1_DISCOVER_JOBS: joi.string().required(),
    SERVICE_API_UEP_JOB_V1_GENERAL_SEARCH: joi.string().required(),

    SERVICE_API_UEP_PROFILE_V1_GET_JOB_EXPERIENCE: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_UPDATE_JOB_EXPERIENCE: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_DELETE_JOB_EXPERIENCE: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_UPDATE_JOB_EXPERIENCE_OVERVIEW: joi.string().required(),

    SERVICE_API_UEP_PROFILE_V1_GET_EDUCATION_INFO: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_UPDATE_EDUCATION_INFO: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_DELETE_EDUCATION_INFO: joi.string().required(),

    SERVICE_API_UEP_PROFILE_V1_CHECK_ELIGIBILITY: joi.string().required(),

    SERVICE_API_UEP_PROFILE_V1_GET_CERTIFICATES: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_UPDATE_CERTIFICATE: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_DELETE_CERTIFICATE: joi.string().required(),

    SERVICE_API_UEP_PROFILE_V1_GET_ADDITIONAL_INFORMATION: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_UPDATE_ADDITIONAL_INFORMATION: joi.string().required(),

    SERVICE_API_UEP_PROFILE_V1_GET_LANGUAGES: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_UPDATE_LANGUAGE: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_DELETE_LANGUAGE: joi.string().required(),

    SERVICE_API_UEP_PROFILE_V1_GET_SKILLS: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_UPDATE_SKILLS: joi.string().required(),

    SERVICE_API_UEP_PROFILE_V1_GET_RESIDENCE_INFO: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_UPDATE_RESIDENCE_INFO: joi.string().required(),

    SERVICE_API_UEP_WISHLIST_V1_DELETE_WISHLIST: joi.string().required(),
    SERVICE_API_UEP_WISHLIST_V1_SAVE_WISHLIST: joi.string().required(),

    SERVICE_API_UEP_NOMINATION_V1_CREATE_NOMINATION: joi.string().required(),
    SERVICE_API_UEP_NOMINATION_V1_COUNT_NOMINATIONS: joi.string().required(),

    SERVICE_API_UEP_PROFILE_V1_GET_JOB_PREFERENCE: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_UPDATE_JOB_PREFERENCE: joi.string().required(),

    SERVICE_API_UEP_PROFILE_V1_UPDATE_FULL_TIME_STUDENT: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_UPDATE_HAS_CERTIFICATE: joi.string().required(),
    SERVICE_API_UEP_INTERVIEW_V1_GET_INTERVIEWS: joi.string().required(),
    SERVICE_API_UEP_OFFER_V1_GET_OFFERS: joi.string().required(),
    SERVICE_API_UEP_OFFER_V1_OFFER_STATUS: joi.string().required(),
    SERVICE_API_UEP_OFFER_V1_OFFER_COUNT: joi.string().required(),
    SERVICE_API_UEP_LOOKUP_V1_GET_LOOKUPS: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_CREATE_PROFILE: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_GET_PERSONAL_INFO: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_GET_CONTACT_INFO: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_UPDATE_PERSONAL_INFO: joi.string().required(),
    SERVICE_API_UEP_PROFILE_V1_UPDATE_CONTACT_INFO: joi.string().required(),
    SERVICE_API_UEP_LOOKUP_V1_GET_LOOKUPS_TYPES: joi.string().required(),
    SERVICE_API_UEP_LOOKUP_V1_GET_ENTITIES: joi.string().required(),
    SERVICE_API_UEP_DOCUMENT_V1_DOWNLOAD: joi.string().required(),
    SERVICE_API_UEP_DOCUMENT_V1_UPLOAD: joi.string().required(),
    SERVICE_API_UEP_DOCUMENT_V1_ENTITY_LOGO_DOWNLOAD: joi.string().required(),

    // PF
    SERVICE_API_PF: joi.string().required(),
    // MOHRE
    MOHRE_BASE_URL: joi.string().required(),
    SERVICE_API_MOHRE_GET_EMPLOYEE_DETAILS: joi.string().required(),
  })
  .unknown()
  .required();
