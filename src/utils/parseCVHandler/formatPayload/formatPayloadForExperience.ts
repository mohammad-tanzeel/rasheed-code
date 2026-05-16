import { ExperienceType } from 'types/profile/experience';

export const formatPayloadForExperience = (jobExperience: ExperienceType) => {
  if (jobExperience.isSavedToDB) {
    return null;
  }
  const {
    jobTitleId,
    otherJobTitle,
    seniorityLevelId,
    otherSeniorityLevel,
    primaryJobRole,
    entityIndustryId,
    entitySectorId,
    entityId,
    otherEntity,
    workTypeId,
    workModeId,
    entityCountryId,
    reasonforLeaving,
    entityLocationEmirateId,
    entityLocationCityId,
    startDate,
    endDate,
  } = jobExperience;
  let jobExperiencePayload: any = {
    jobTitleId,
    ...(jobTitleId ? {} : { otherJobTitle }),
    seniorityLevelId,
    primaryJobRole,
    entityIndustryId,
    entitySectorId,
    entityId,
    otherEntity,
    workTypeId,
    workModeId,
    entityCountryId,
    ...(otherSeniorityLevel ? { otherSeniorityLevel } : {}),
    ...(entityLocationEmirateId ? { entityLocationEmirateId } : {}),
    ...(entityLocationCityId ? { entityLocationCityId } : {}),
    ...(startDate ? { startDate } : {}),
    ...(endDate ? { endDate } : {}),
    ...(reasonforLeaving ? { reasonforLeaving } : {}),
  };
  return {
    jobExperience: jobExperiencePayload,
  };
};
