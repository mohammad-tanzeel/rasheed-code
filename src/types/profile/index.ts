import { CV_PARSER_SECTIONS } from 'types/cvParsing';
import { AdditionalInfoSectionType } from './additionalInfo';
import { CertificateSectionType } from './certificate';
import { ContactInfoSectionType } from './contactInfo';
import { EducationSectionType } from './education';
import { ExperienceSectionType } from './experience';
import { JobPreferencesSectionType } from './jobPreference';
import { LanguageSectionType } from './language';
import { PersonalInfoSectionType } from './personalInfo';
import { ResidenceInfoSectionType } from './residenceInfo';
import { SkillsSectionType } from './skills';

export type ParsedJobSeekerProfileType = {
  [CV_PARSER_SECTIONS.BASIC]: PersonalInfoSectionType;
  [CV_PARSER_SECTIONS.CONTACT]: ContactInfoSectionType;
  [CV_PARSER_SECTIONS.RESIDENCE]: ResidenceInfoSectionType;
  [CV_PARSER_SECTIONS.SKILLS]: SkillsSectionType;
  [CV_PARSER_SECTIONS.EXPERIENCE]: ExperienceSectionType;
  [CV_PARSER_SECTIONS.EDUCATION]: EducationSectionType;
  [CV_PARSER_SECTIONS.CERTIFICATE]: CertificateSectionType;
  [CV_PARSER_SECTIONS.LANGUAGE]: LanguageSectionType;
  [CV_PARSER_SECTIONS.ADDITIONAL_INFO]: AdditionalInfoSectionType;
  [CV_PARSER_SECTIONS.JOB_PREF]: JobPreferencesSectionType;
  bio?: string;
};
export type ProfileJobSeekerProfileType = {
  [CV_PARSER_SECTIONS.BASIC]: PersonalInfoSectionType;
  [CV_PARSER_SECTIONS.CONTACT]: ContactInfoSectionType;
  [CV_PARSER_SECTIONS.RESIDENCE]: ResidenceInfoSectionType;
  [CV_PARSER_SECTIONS.SKILLS]: SkillsSectionType;
  [CV_PARSER_SECTIONS.EXPERIENCE]: ExperienceSectionType;
  [CV_PARSER_SECTIONS.EDUCATION]: EducationSectionType;
  [CV_PARSER_SECTIONS.CERTIFICATE]: CertificateSectionType;
  [CV_PARSER_SECTIONS.LANGUAGE]: LanguageSectionType;
  [CV_PARSER_SECTIONS.ADDITIONAL_INFO]: AdditionalInfoSectionType;
  [CV_PARSER_SECTIONS.JOB_PREF]: JobPreferencesSectionType;
};
export type ParsedDataIOType = {
  data: { parsedData: ParsedJobSeekerProfileType; profileData: ProfileJobSeekerProfileType };
};
