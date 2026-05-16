import { EducationType } from 'types/profile/education';

export const formatPayloadForEducation = (education: EducationType) => {
  if (education.isSavedToDB) {
    return null;
  }
  const {
    educationLevelId,
    institutionId,
    score,
    fieldOfStudyId,
    specializationId,
    gradingSystemId,
    countryOfEducationId,
    graduationDate,
    certificateDoc,
    academicAchievements,
    extracurricularInvolvement,
    otherInstitute,
  } = education;
  return {
    educationLevelId: educationLevelId,
    fieldOfStudy: fieldOfStudyId,
    ...(specializationId ? { specialization: specializationId } : {}),
    countryOfEducation: countryOfEducationId,
    institution: institutionId,
    ...(graduationDate?.trim() ? { graduationDate } : {}),
    gradingSystem: gradingSystemId,
    score,
    certificationCopySSKey: certificateDoc?.fileSSKey || '',
    ...(academicAchievements ? { scholarshipDetails: academicAchievements } : {}),
    ...(extracurricularInvolvement ? { extracurricularDetails: extracurricularInvolvement } : {}),
    ...(otherInstitute ? { otherInstitute: otherInstitute } : {}),
  };
};
