import { BaseType, FileAttachmentType, LocalizedString } from './common';

type YearsOfExperience = {
  id: number;
  en: string;
  ar: string;
};

type ProfileBuilderStatus = {
  personalStep: boolean;
  contactInfoStep: boolean;
  residenceInfoStep: boolean;
  educationStep: boolean;
  jobPreferenceStep: boolean;
  experienceStep: boolean;
  certificationStep: boolean;
  additionalInfoStep: boolean;
  languageInfoStep: boolean;
  recentJobTitle: boolean;
  skillsStep: boolean;
};

export type PersonalInfoSectionType = BaseType & {
  emiratesId: string;
  familyBookId: string;
  firstName: LocalizedString;
  lastName: LocalizedString;
  fullName: LocalizedString;
  yearsOfExperience: YearsOfExperience;
  latestJobTitle: LocalizedString;
  profileBuilderStatus: ProfileBuilderStatus;
  profileCompletionPercent: number;
  dateOfBirth: string; // or `Date` if parsed
  personalPhoto: FileAttachmentType;
  genderId: number;
  gender: LocalizedString;
  aboutMe: string;
  passportNumber?: string;
  nationalityId?: number;
};
export type PersonalInfoPayloadType = Partial<
  Pick<PersonalInfoSectionType, 'aboutMe' | 'familyBookId'> & {
    personalPhoto: FileAttachmentType | string;
  }
>;
