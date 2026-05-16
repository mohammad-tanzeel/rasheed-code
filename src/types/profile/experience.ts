import { BaseType, LocalizedString, LookUpDataType } from './common';

export type ExperienceType = BaseType & {
  experienceSSKey: string;

  jobTitleId: number;
  jobTitle: LocalizedString;
  otherJobTitle: string;

  levelOfSeniorityId: number;
  seniorityLevelId?: number;
  levelOfSeniority: LocalizedString;
  otherLevelOfSeniority: string;
  otherSeniorityLevel?: string;

  primaryJobRole: string;
  entitySectorId: number;
  entitySector: LocalizedString;
  entityId: number;
  entity: LocalizedString;
  workTypeId: number;
  workType: LocalizedString;
  workModeId: number;
  workMode: LocalizedString;
  entityCountryId: number;
  entityCountry: LocalizedString;

  entityEmirateId: number;
  entityLocationEmirateId?: number;
  entityEmirate: LocalizedString;

  entityIndustryId: number;
  entityIndustry: LocalizedString;
  startDate: string; // ISO date string
  endDate: string; // ISO date or empty string

  reasonForLeaving: string;
  reasonforLeaving?: string;

  entityCityId: number;
  entityCity: LocalizedString;
  entityLocationCityId?: number;
  otherEntity: string;
};
export type ExperienceSectionType = BaseType & {
  items: Record<string, ExperienceType>;
  cv?: {
    fileId: string;
    fileSSKey: string;
    fileName: string;
    size: number;
  };
  //totalYearsOfExperience: number;
  totalYearsOfExperience: LookUpDataType;
};
