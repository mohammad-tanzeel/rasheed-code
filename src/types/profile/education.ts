import { BaseType, FileAttachmentType, LocalizedString } from './common';

export type EducationType = BaseType & {
  educationSSKey: string;
  educationSSkey?: string;

  educationLevelId: number;
  educationLevel: LocalizedString;

  fieldOfStudyId: number;
  fieldOfStudy: LocalizedString;

  specializationId: number;
  specialization: LocalizedString;

  countryOfEducationId: number;
  countryOfEducation: LocalizedString;

  institutionId: number;
  institution: LocalizedString;
  otherInstitute?: string;

  graduationDate: string; // ISO string or empty string
  gradingSystemId: number;
  gradingSystem: LocalizedString;

  score: string;
  academicAchievements: string;
  extracurricularInvolvement: string;

  certificateDoc: FileAttachmentType | null;
};

export type EducationSectionType = BaseType & {
  items: Record<string, EducationType>;
  isFullTimeStudent: boolean;
  isFulltimeStudentUpdated: boolean;
};
