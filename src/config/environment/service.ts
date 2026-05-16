import config from 'config/environment/variables';
import { serviceSchema } from 'config/environment/schemas';

const { error, value: envVars } = serviceSchema.validate(config);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

export default {
  publicUrl: envVars.PUBLIC_URL,
  journeyTemplatePublicUrl: envVars.JOURNEY_TEMPLATE_PUBLIC_URL,
  projectName: envVars.PROJECT_NAME,
  aduUnitId: envVars.ADU_UNIT_ID,
  env: envVars.NODE_ENV,
  authCredentials: {
    url: envVars.AUTH_URL,
    grantType: envVars.AUTH_GRANT_TYPE,
    clientId: envVars.AUTH_CLIENT_ID,
    clientSecret: envVars.AUTH_CLIENT_SECRET,
  },
  disableRateLimiter: envVars.DISABLE_RATE_LIMITER,
  tammOrigin: envVars.TAMM_ORIGIN,
  cache: {
    ttl: envVars.CACHE_TTL,
    ttc: envVars.CACHE_TTC,
  },
  log: {
    level: envVars.LOG_LEVEL,
    directory: envVars.LOG_PATH,
    types: envVars.LOG_TYPES,
  },
  port: envVars.PORT,
  baseApiUrl: envVars.BASE_API_URL,
  authHeaders: {
    internal: envVars.SERVICE_API_HEADER_INTERNAL,
    external: envVars.SERVICE_API_HEADER_EXTERNAL,
  },
  io: {
    host: envVars.IO_SERVICE_HOST,
    apolloEndpoint: envVars.IO_SERVICE_APOLLO_ENDPOINT,
  },
  ioMemory: {
    host: envVars.IO_MEMORY_SERVICE_HOST,
    apolloEndpoint: envVars.IO_MEMORY_SERVICE_APOLLO_ENDPOINT,
  },
  document: {
    host: envVars.DOCUMENT_SERVICE_HOST,
    endpoint: envVars.DOCUMENT_SERVICE_ENDPOINT,
    appId: envVars.APP_ID,
    userId: envVars.USER_ID,
  },
  esb: {
    gsp: {
      baseUrl: envVars.GSP_SERVICE_BASE_URL,
      getServiceById: envVars.GSP_SERVICE_BY_ID_ENDPOINT,
      getServiceByCode: envVars.GSP_SERVICE_BY_CODE_ENDPOINT,
    },
    cms: {
      baseUrl: envVars.CMS_ESB_SERVICE_BASE_URL,
    },
    ded: {
      baseUrl: envVars.DED_SERVICE_BASE_URL,
      getTradeLicenceDetails: envVars.DED_TRADE_LICENCE_DETAILS,
    },
  },
  gsp: {
    baseUrl: envVars.GSP_SERVICE_BASE_URL,
    getServiceById: envVars.GSP_SERVICE_BY_ID_ENDPOINT,
    getServiceByCode: envVars.GSP_SERVICE_BY_CODE_ENDPOINT,
  },
  cms: {
    baseUrl: envVars.CMS_ESB_SERVICE_BASE_URL,
  },
  smartpass: {
    host: {
      private: envVars.SMARTPASS_PRIVATE_BASE,
    },
    endpoints: {
      userInfoEndpoint: envVars.SMARTPASS_USER_INFO_ENDPOINT,
    },
  },
  migsMicroServiceUrl: envVars.API_MIGS_SERVICE_URL,
  auth: {
    xCentraSiteApiKey: envVars.API_CENTRASITE_KEY,
    xGatewayAPIKey: envVars.X_GATEWAY_API_KEY,
    apiKey: envVars.API_KEY,
    apiKeyHeader: envVars.API_KEY_HEADER,
    xCentraSiteApiKeyHeader: envVars.API_CENTRASITE_HEADER,
    mohreApiKeyHeader: envVars.API_MOHRE_GATEWAY_HEADER,
    baseUrl: envVars.DED_API_BASE,
    endpoint: envVars.DED_APPEND_PATH,
    agency: envVars.DED_AGENCY,
    userId: envVars.DED_USER_ID,
    pass: envVars.DED_PASS,
    agency2: envVars.DED_AGENCY_S,
    userId2: envVars.DED_USER_ID,
    pass2: envVars.DED_PASSWORD,
  },
  migsBaseUrl: envVars.MIGS_BASE_URL,
  migsSecretKey: envVars.MIGS_SECURE_KEY,
  migsUserName: envVars.MIGS_USER_NAME,
  migsPassword: envVars.MIGS_USER_PASSWORD,
  migsMerchantId: envVars.MIGS_MERCHANT_ID,
  migsAccessCode: envVars.MIGS_ACCESS_CODE,
  migsVersion: envVars.MIGS_VERSION || '1',
  tammUrl: envVars.TAMM_URL,
  uep: {
    baseUrl: envVars.UEP_API_BASE_URL,
    apiGatewayKey: envVars.SAS_ADU_UEP_API_GATEWAY_KEY,
    v1: {
      accessToken: envVars.SERVICE_API_UEP_AUTH_V1_GET_ACCESS_TOKEN,
      createUpdateUser: envVars.SERVICE_API_UEP_AUTH_V1_SAVE_USER_DETAILS,
      // job: {
      getJobDetails: envVars.SERVICE_API_UEP_JOB_V1_GET_JOB_DETAILS,
      getJobs: envVars.SERVICE_API_UEP_JOB_V1_GET_JOBS,
      discoverJobs: envVars.SERVICE_API_UEP_JOB_V1_DISCOVER_JOBS,
      generalSearch: envVars.SERVICE_API_UEP_JOB_V1_GENERAL_SEARCH,
      // },
      wishlist: {
        deleteWishlist: envVars.SERVICE_API_UEP_WISHLIST_V1_DELETE_WISHLIST,
        saveWishlist: envVars.SERVICE_API_UEP_WISHLIST_V1_SAVE_WISHLIST,
      },
      nomination: {
        createNomination: envVars.SERVICE_API_UEP_NOMINATION_V1_CREATE_NOMINATION,
        nominationsCount: envVars.SERVICE_API_UEP_NOMINATION_V1_COUNT_NOMINATIONS,
      },
      // interview: {
      getInterviews: envVars.SERVICE_API_UEP_INTERVIEW_V1_GET_INTERVIEWS,
      // },
      // offer: {
      getOffers: envVars.SERVICE_API_UEP_OFFER_V1_GET_OFFERS,
      offerStatus: envVars.SERVICE_API_UEP_OFFER_V1_OFFER_STATUS,
      getOfferCount: envVars.SERVICE_API_UEP_OFFER_V1_OFFER_COUNT,
      // },
      // lookup: {
      getLookups: envVars.SERVICE_API_UEP_LOOKUP_V1_GET_LOOKUPS,
      getLookupsTyes: envVars.SERVICE_API_UEP_LOOKUP_V1_GET_LOOKUPS_TYPES,
      getEntities: envVars.SERVICE_API_UEP_LOOKUP_V1_GET_ENTITIES,
      // },
      profile: {
        createProfile: envVars.SERVICE_API_UEP_PROFILE_V1_CREATE_PROFILE,
        getPersonalInfo: envVars.SERVICE_API_UEP_PROFILE_V1_GET_PERSONAL_INFO,
        checkEligibility: envVars.SERVICE_API_UEP_PROFILE_V1_CHECK_ELIGIBILITY,
        updatePersonalInfo: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_PERSONAL_INFO,
        // contactInfo: {
        getContactInfo: envVars.SERVICE_API_UEP_PROFILE_V1_GET_CONTACT_INFO,
        updateContactInfo: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_CONTACT_INFO,
        // // },
        // residenceInfo: {
        getResidenceInfo: envVars.SERVICE_API_UEP_PROFILE_V1_GET_RESIDENCE_INFO,
        updateResidenceInfo: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_RESIDENCE_INFO,
        // },
        // educationInfo: {
        getEducationInfo: envVars.SERVICE_API_UEP_PROFILE_V1_GET_EDUCATION_INFO,
        updateEducationInfo: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_EDUCATION_INFO,
        deleteEducationInfo: envVars.SERVICE_API_UEP_PROFILE_V1_DELETE_EDUCATION_INFO,
        // },
        // jobExperience: {
        getJobExperience: envVars.SERVICE_API_UEP_PROFILE_V1_GET_JOB_EXPERIENCE,
        updateJobExperience: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_JOB_EXPERIENCE,
        deleteJobExperience: envVars.SERVICE_API_UEP_PROFILE_V1_DELETE_JOB_EXPERIENCE,
        updateJobExperienceOverview: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_JOB_EXPERIENCE_OVERVIEW,
        // },
        // jobPreference: {
        getJobPreference: envVars.SERVICE_API_UEP_PROFILE_V1_GET_JOB_PREFERENCE,
        updateJobPreference: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_JOB_PREFERENCE,
        // },
        // skills: {
        getSkills: envVars.SERVICE_API_UEP_PROFILE_V1_GET_SKILLS,
        updateSkills: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_SKILLS,
        // },
        // language: {
        getLanguages: envVars.SERVICE_API_UEP_PROFILE_V1_GET_LANGUAGES,
        updateLanguage: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_LANGUAGE,
        deleteLanguage: envVars.SERVICE_API_UEP_PROFILE_V1_DELETE_LANGUAGE,
        // },
        // additionalInformation: {
        getAdditionalInformation: envVars.SERVICE_API_UEP_PROFILE_V1_GET_ADDITIONAL_INFORMATION,
        updateAdditionalInformation: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_ADDITIONAL_INFORMATION,
        // },
        // certificates: {
        getCertificates: envVars.SERVICE_API_UEP_PROFILE_V1_GET_CERTIFICATES,
        updateCertificate: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_CERTIFICATE,
        deleteCertificate: envVars.SERVICE_API_UEP_PROFILE_V1_DELETE_CERTIFICATE,
        // },
        updateFullTimeStudent: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_FULL_TIME_STUDENT,
        updateHasCertificate: envVars.SERVICE_API_UEP_PROFILE_V1_UPDATE_HAS_CERTIFICATE,

        getParsedCVResult: envVars.SERVICE_API_UEP_PROFILE_V1_GET_PARSED_CV_RESULT,
      },
      document: {
        upload: envVars.SERVICE_API_UEP_DOCUMENT_V1_UPLOAD,
        download: envVars.SERVICE_API_UEP_DOCUMENT_V1_DOWNLOAD,
        entityLogoDownload: envVars.SERVICE_API_UEP_DOCUMENT_V1_ENTITY_LOGO_DOWNLOAD,
      },
    },
  },
  enc12x12: {
    host: envVars.SERVICE_API_BASE_URL,
    prefixUrl: envVars.SERVICE_PREFIX_URL,
    adcd: {
      getCivilDefenceDetails: envVars.SERVICE_API_ADCD_GET_APPLICATION_STATUS,
    },
    ica: {
      baseUrl: envVars.ICA_API_BASE_URL,
      getPersonProfile: envVars.SERVICE_API_ICA_GET_PERSON_PROFILE,
      getPersonInquiry: envVars.SERVICE_API_ICA_GET_PERSON_INQUIRY,
    },
    pensionFund: {
      baseUrl: envVars.SERVICE_API_PF,
      pfServiceKey: envVars.PF_API_SERVICE_KEY,
      pfConsumerEntity: envVars.PF_API_CONSUMER_ENTITY,
    },
    mohre: {
      xGatewayAPIKey: envVars.MOHRE_X_GATEWAY_API_KEY,
      baseUrl: envVars.MOHRE_BASE_URL,
      getEmployeeDetails: envVars.SERVICE_API_MOHRE_GET_EMPLOYEE_DETAILS,
    },
  },
};
