import { CV_PARSER_SECTIONS, SectionKeys } from 'types/cvParsing';
import { AdditionalInfoSectionType } from 'types/profile/additionalInfo';
import { CertificateSectionType, CertificateType } from 'types/profile/certificate';
import { ContactInfoSectionType } from 'types/profile/contactInfo';
import { EducationSectionType, EducationType } from 'types/profile/education';
import { ExperienceSectionType, ExperienceType } from 'types/profile/experience';
import { JobPreferencesSectionType } from 'types/profile/jobPreference';
import { LanguageSectionType, LanguageType } from 'types/profile/language';
import { PersonalInfoSectionType } from 'types/profile/personalInfo';
import { ResidenceInfoSectionType } from 'types/profile/residenceInfo';
import { SkillsSectionType } from 'types/profile/skills';
import { formatPayloadForCertificate } from './formatPayloadForCertificate';
import { formatPayloadForEducation } from './formatPayloadForEducation';
import { formatPayloadForExperience } from './formatPayloadForExperience';
import { formatPayloadForJobPreference } from './formatPayloadForJobPreference';

export const formatPayloadForCVParsing = (
  sectionKey: SectionKeys,
  sectionData:
    | PersonalInfoSectionType
    | ContactInfoSectionType
    | ResidenceInfoSectionType
    | SkillsSectionType
    | EducationSectionType
    | ExperienceSectionType
    | LanguageSectionType
    | CertificateSectionType
    | AdditionalInfoSectionType
    | JobPreferencesSectionType,
  { primaryKeyIdForGet, isOverview = false }: { primaryKeyIdForGet?: string; isOverview?: boolean },
) => {
  let payload: any;
  if ('isSavedToDB' in sectionData && sectionData.isSavedToDB) {
    return null;
  }
  let list: Record<string, any> = [];
  switch (sectionKey) {
    case CV_PARSER_SECTIONS.SKILLS:
      const { skills } = sectionData as SkillsSectionType;
      payload = { skillIds: skills.map((item: any) => item.id) };
      break;
    case CV_PARSER_SECTIONS.BASIC:
      const { familyBookId, aboutMe, personalPhoto } = sectionData as PersonalInfoSectionType;
      payload = {
        ...(familyBookId.trim() ? { familyBookId: familyBookId.trim() } : {}),
        aboutMe,
        ...(personalPhoto?.fileSSKey ? { personalPhoto: personalPhoto.fileSSKey } : {}),
      };
      break;
    case CV_PARSER_SECTIONS.RESIDENCE:
      const { countryId, emirateId, cityId, districtId, address } = sectionData as ResidenceInfoSectionType;
      payload = { countryId };
      if (emirateId) {
        payload = { ...payload, emirateId };
      }
      if (cityId) {
        payload = { ...payload, cityId };
      }
      if (districtId) {
        payload = { ...payload, districtId };
      }
      if (address) {
        payload = { ...payload, address: address.trim() };
      }
      break;
    case CV_PARSER_SECTIONS.CONTACT:
      const { phone2, linkedInUrl } = sectionData as ContactInfoSectionType;
      payload = { phone2, linkedInUrl };
      break;
    case CV_PARSER_SECTIONS.JOB_PREF:
      payload = formatPayloadForJobPreference(sectionData as JobPreferencesSectionType);
      break;
    case CV_PARSER_SECTIONS.ADDITIONAL_INFO:
      const {
        maritalStatusId,
        numberOfDependents,
        nationalServiceStatus,
        drivingLicenseTypeId,
        isPOD,
        podCardNumber,
        jobSearchDurationId,
        isSsaEligibility,
        isStayUpdatedWithJobs,
        preferredCommunicationChannels,
        nationalServiceNotApplicableReason,
        disabilityType,
      } = sectionData as AdditionalInfoSectionType;
      const { statusId, gradeId, nationalServiceEvidenceDoc, notApplicableReason } = nationalServiceStatus;
      payload = {
        maritalStatusID: maritalStatusId,
        numberOfDependents: numberOfDependents,
        nationalServiceStatusID: statusId,
        militaryServiceGradeID: gradeId,
        nationalServiceEvidenceDocSSKey: nationalServiceEvidenceDoc.fileSSKey,
        drivingLicenseTypeID: drivingLicenseTypeId,
        isPOD: isPOD,
        ...(isPOD ? { podCardNumber } : {}),
        ...(isPOD ? { disabilityTypeIds: disabilityType?.map((item) => +item.disabilityTypeId) } : {}),
        isEligibleForSSA: isSsaEligibility,
        jobSearchDurationID: jobSearchDurationId,
        isStayUpdatedWithJobs: isStayUpdatedWithJobs,
        preferredComChannelIds: preferredCommunicationChannels?.map((item) => item.communicationChannelId) || [],
        isInterestedInJobs: isStayUpdatedWithJobs,
      };
      let finalNotApplicableReason = notApplicableReason?.trim() || nationalServiceNotApplicableReason?.trim();
      if (finalNotApplicableReason) {
        payload = { ...payload, notApplicableReason: finalNotApplicableReason };
        delete payload.nationalServiceEvidenceDocSSKey;
      }
      break;
    case CV_PARSER_SECTIONS.EXPERIENCE:
      const { items, cv } = sectionData as ExperienceSectionType;
      if (isOverview && cv?.fileSSKey) {
        payload = { cvSSKey: cv.fileSSKey };
      } else {
        list = Object.values(items);
        if (list.length === 0) {
          payload = { hasExperience: false };
        } else {
          payload = list
            .filter((item: ExperienceType) => !item.isSavedToDB)
            .map((item: ExperienceType) => ({
              data: formatPayloadForExperience(item),
              id: item[primaryKeyIdForGet as keyof typeof item],
            }));
        }
      }
      break;
    case CV_PARSER_SECTIONS.EDUCATION:
      const {
        items: educationItems,
        isFullTimeStudent,
        isFulltimeStudentUpdated,
      } = sectionData as EducationSectionType;
      if (isOverview) {
        if (isFulltimeStudentUpdated) {
          payload = { isFullTimeStudent };
        }
      } else {
        list = Object.values(educationItems);
        payload = list
          .filter((educationItem: EducationType) => !educationItem.isSavedToDB)
          .map((educationItem: EducationType) => ({
            data: formatPayloadForEducation(educationItem),
            id: educationItem[primaryKeyIdForGet as keyof typeof educationItem],
          }));
      }
      break;
    case CV_PARSER_SECTIONS.CERTIFICATE:
      const { items: certificateItems, hasCertificate } = sectionData as CertificateSectionType;
      if (isOverview) {
        payload = { hasCertificate };
      } else {
        list = Object.values(certificateItems);
        payload = list
          .filter((certificateItem: CertificateType) => !certificateItem.isSavedToDB)
          .map((certificateItem: CertificateType) => ({
            data: formatPayloadForCertificate(certificateItem),
            id: certificateItem[primaryKeyIdForGet as keyof typeof certificateItem],
          }));
      }

      break;
    case CV_PARSER_SECTIONS.LANGUAGE:
      const { items: languages } = sectionData as LanguageSectionType;
      list = Object.values(languages);
      payload = list
        .filter((languageItem: LanguageType) => !languageItem.isSavedToDB)
        .map((language: LanguageType) => {
          const { languageId, levelId, hasCertificate } = language;
          return {
            data: { languageId, levelId, hasCertificate },
            id: language[primaryKeyIdForGet as keyof typeof language],
          };
        });
      break;
  }
  return payload;
};
