import { BaseType, LocalizedString } from './common';

type CommonUpdateJobPreferenceFields = {
  jobTitleId?: number;
  otherJobTitles?: string[];
  entitySectorIds?: number[];
  isWillingtoTravel: boolean;
  willingToLearnNewSkillsId: number;
  availableStartDate?: string;
  cityIds?: number[];
  industryIds?: number[];
  shiftIds?: number[];
  workModeIds?: number[];
  workTypeIds?: number[];
};
export type UpdateJobPreferenceType =
  | (CommonUpdateJobPreferenceFields & {
      isMilitaryRelatedJob: true;
      weight: number;
      height: number;
    })
  | (CommonUpdateJobPreferenceFields & {
      isMilitaryRelatedJob: false;
    });
export type JobPreferencesSectionType = BaseType & {
  shiftIds?: number[];
  isMilitaryRelatedJobs: boolean;
  isWillingToTravel: boolean;
  availableStartDate: string;
  cities: { cityId: number; cityName: LocalizedString }[];
  entitySectors: { sectorId: number; sectorName: LocalizedString }[];
  industries: { industryId: number; industryName: LocalizedString }[];
  height: number;
  weight: number;
  jobTitleId: number;
  jobTitle: LocalizedString;
  otherJobTitles: string[];
  preferedShifts: { preferedShiftId: number; preferedShiftName: LocalizedString }[];
  willingToLearnNewSkillId: number;
  isWillingToLearnNewSkills?: LocalizedString;
  workModes: { workModeId: number; workModeName: LocalizedString }[];
  workTypes: { workTypeId: number; workTypeName: LocalizedString }[];
};
