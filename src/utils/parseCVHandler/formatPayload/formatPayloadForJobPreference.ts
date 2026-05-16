import { JobPreferencesSectionType, UpdateJobPreferenceType } from 'types/profile/jobPreference';

export const formatPayloadForJobPreference = (
  jobPreference: JobPreferencesSectionType,
): UpdateJobPreferenceType | null => {
  if (jobPreference.isSavedToDB) {
    return null;
  }
  const {
    isMilitaryRelatedJobs,
    availableStartDate,
    cities,
    entitySectors,
    height,
    industries,
    isWillingToTravel,
    jobTitleId,
    otherJobTitles,
    preferedShifts,
    weight,
    workModes,
    workTypes,
    willingToLearnNewSkillId,
  } = jobPreference;

  let jobPreferencePayload: any = {
    isMilitaryRelatedJob: isMilitaryRelatedJobs,
    isWillingtoTravel: isWillingToTravel,
    willingToLearnNewSkillsId: willingToLearnNewSkillId,
  };
  if (availableStartDate) {
    jobPreferencePayload = { ...jobPreferencePayload, availableStartDate };
  }
  if (isMilitaryRelatedJobs) {
    jobPreferencePayload = { ...jobPreferencePayload, weight, height };
  }
  if (cities.length !== 0) {
    jobPreferencePayload = { ...jobPreferencePayload, cityIds: cities.map((item) => item.cityId) };
  }
  if (preferedShifts.length !== 0) {
    jobPreferencePayload = { ...jobPreferencePayload, shiftIds: preferedShifts.map((item) => item.preferedShiftId) };
  }
  if (jobTitleId) {
    jobPreferencePayload = { ...jobPreferencePayload, jobTitleId };
  }
  if (otherJobTitles.length !== 0) {
    jobPreferencePayload = { ...jobPreferencePayload, otherJobTitles };
  }
  if (entitySectors.length !== 0) {
    jobPreferencePayload = { ...jobPreferencePayload, entitySectorIds: entitySectors.map((item) => item.sectorId) };
  }
  if (industries.length !== 0) {
    jobPreferencePayload = { ...jobPreferencePayload, industryIds: industries.map((item) => item.industryId) };
  }
  if (workTypes.length !== 0) {
    jobPreferencePayload = { ...jobPreferencePayload, workTypeIds: workTypes.map((item) => item.workTypeId) };
  }
  if (workModes.length !== 0) {
    jobPreferencePayload = { ...jobPreferencePayload, workModeIds: workModes.map((item) => item.workModeId) };
  }
  return {
    ...jobPreferencePayload,
  };
};
