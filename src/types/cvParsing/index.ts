import Joi from '@hapi/joi';
import { LOOKUP_TYPES } from 'constants/uep';
import { AdditionalInfoSectionType } from 'types/profile/additionalInfo';
import { CertificateSectionType } from 'types/profile/certificate';
import { ContactInfoSectionType } from 'types/profile/contactInfo';
import { EducationSectionType } from 'types/profile/education';
import { ExperienceSectionType } from 'types/profile/experience';
import { JobPreferencesSectionType } from 'types/profile/jobPreference';
import { LanguageSectionType } from 'types/profile/language';
import { PersonalInfoSectionType } from 'types/profile/personalInfo';
import { ResidenceInfoSectionType } from 'types/profile/residenceInfo';
import { SkillsSectionType } from 'types/profile/skills';
import { transformToFEFormat } from 'utils/parseCVHandler/transformToFEFormat';

export const CV_PARSER_SECTIONS = {
  BASIC: 'personalInfo',
  SKILLS: 'skills',
  CONTACT: 'contactInfo',
  RESIDENCE: 'residenceInfo',
  EXPERIENCE: 'jobExperience',
  EDUCATION: 'education',
  ADDITIONAL_INFO: 'additionalInfo',
  JOB_PREF: 'jobPreference',
  CERTIFICATE: 'certificate',
  LANGUAGE: 'language',
} as const;

export type IODataSectionMap = {
  personalInfo: PersonalInfoSectionType;
  skills: SkillsSectionType;
  contactInfo: ContactInfoSectionType;
  residenceInfo: ResidenceInfoSectionType;
  jobExperience: ExperienceSectionType;
  education: EducationSectionType;
  additionalInfo: AdditionalInfoSectionType;
  jobPreference: JobPreferencesSectionType;
  certificate: CertificateSectionType;
  language: LanguageSectionType;
};

export type SectionKeys = keyof IODataSectionMap;
export type SectionValues = IODataSectionMap[keyof IODataSectionMap];

export type AutoPrimaryKeyType =
  | 'experienceSSKey'
  | 'experienceSSkey'
  | 'educationSSKey'
  | 'educationSSkey'
  | 'certificateSSKey'
  | 'tempLanguageSSKey';
export type OptionsTypes = {
  lookupTypeId: (typeof LOOKUP_TYPES)[keyof typeof LOOKUP_TYPES];
  getValue: string;
  getId?: string;
  isMany?: boolean;
  formatForGetData?: { id: string; value: string };
};

export type APIConfigurations = { endpoint: string; method: 'PUT' | 'POST'; validationSchema: Joi.ObjectSchema<any> };

export type CVDataSection = {
  api: APIConfigurations;
  autoPrimaryKey?: { get: AutoPrimaryKeyType; post: AutoPrimaryKeyType };
  entity?: Record<string, Omit<OptionsTypes, 'lookupTypeId'>>;
  lookups?: Record<string, OptionsTypes>;
  nonLookups?: Record<string, { getValue: string }>;
  documents?: Record<string, any>;
  overview?: APIConfigurations;
  listOfModifiedKeyChecks?: { getPropertyKey: string; modifiedCheckFlagKey: string }[];
};

export type CVParsingAPICall = APIConfigurations & {
  apiName: SectionKeys;
  payload: Record<string, unknown>;
  tempPrimaryKey?: string;
};
export type JoiValidationErrorType = Partial<Record<SectionKeys, Record<string, any>>>;
type SubmitProfileErrorType = {
  statusCode: number;
  sectionName: SectionKeys;
  errorType: string;
  validationErrors?: Record<string, any>[];
  error?: any;
  payload?: any;
};
export type SubmitProfileResponseType = {
  errors?: Partial<Record<SectionKeys, SubmitProfileErrorType[]>>;
  success?: Partial<Record<SectionKeys, unknown>>;
};

export type CVParsingIODataFormatType = ReturnType<typeof transformToFEFormat>;
