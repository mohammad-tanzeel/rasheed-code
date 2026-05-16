import { OTHER_CERTICATION_TITLE_ID } from 'constants/uep';
import { IODataSectionMap, SectionKeys } from 'types/cvParsing';
import { CertificateType } from 'types/profile/certificate';
import { LookUpDataType } from 'types/profile/common';
import { EducationType } from 'types/profile/education';
import { ExperienceType } from 'types/profile/experience';
import { LanguageType } from 'types/profile/language';
import { generateTempCustomUUID } from 'utils/helpers/uuidGenerator';

export const transformToFEFormat = (apiResponse: Record<string, any>) => {
  const { parsedData, profileData } = apiResponse;
  const { additionalInfo, contactInfo, cv, jobPreference, personalInfo, residenceInfo } = profileData;
  const parsedJobExpInfo: Record<string, ExperienceType> = {};
  const parsedEduInfo: Record<string, EducationType> = {};
  const parsedCertsInfo: Record<string, CertificateType> = {};
  const parsedLanguageInfo: Record<string, LanguageType> = {};
  parsedData.languages.forEach((item: any) => {
    // eslint-disable-next-line security/detect-object-injection
    parsedLanguageInfo[item.languageId] = {
      ...item,
      tempLanguageSSKey: item.languageId,
      isSavedToDB: false,
    };
  });

  parsedData.jobExperience?.forEach((exp: any) => {
    const experienceSSKey = generateTempCustomUUID();

    // eslint-disable-next-line security/detect-object-injection
    parsedJobExpInfo[experienceSSKey] = {
      ...exp,
      seniorityLevelId: exp.levelOfSeniorityId,
      experienceSSKey,
      isSavedToDB: false,
    };
  });
  parsedData.education?.forEach((edu: any) => {
    const educationSSKey = generateTempCustomUUID();

    // eslint-disable-next-line security/detect-object-injection
    parsedEduInfo[educationSSKey] = {
      ...edu,
      educationSSKey,
      educationSSkey: educationSSKey,
      certificateDoc: null,
      isSavedToDB: false,
    };
  });

  parsedData.certificates?.forEach((cert: any) => {
    const certificateSSKey = generateTempCustomUUID();
    // eslint-disable-next-line security/detect-object-injection
    parsedCertsInfo[certificateSSKey] = {
      ...cert,
      ...(!cert.certificationTitleId ? { certificationTitleId: OTHER_CERTICATION_TITLE_ID } : {}),
      certificateSSKey,
      certificationCopy: null,
      isSavedToDB: false,
    };
  });

  const transformedObj: Partial<IODataSectionMap> = {
    skills: { skills: parsedData.skills, isSavedToDB: false },
    jobExperience: {
      items: parsedJobExpInfo,
      totalYearsOfExperience: parsedData.totalYearsOfExperience as LookUpDataType,
      cv,
      isSavedToDB: false,
    },
    education: {
      items: parsedEduInfo,
      isFullTimeStudent: false,
      isFulltimeStudentUpdated: false,
      isSavedToDB: false,
    },
    certificate: {
      hasCertificate: Object.keys(parsedCertsInfo).length > 0,
      isSavedToDB: false,
      items: parsedCertsInfo,
    },
    language: {
      items: parsedLanguageInfo,
    },
    residenceInfo: { ...parsedData.residenceInfo, isSavedToDB: false },
    contactInfo: {
      ...parsedData.contactInfo,
      phone2: parsedData.contactInfo.phone2?.replaceAll(' ', ''),
      email: contactInfo?.email,
      phone1: contactInfo?.phone1,
      isSavedToDB: false,
    },
    additionalInfo: {
      ...additionalInfo,
      isSavedToDB: false,
    },
    jobPreference: {
      ...jobPreference,
      isSavedToDB: false,
    },
    personalInfo: {
      ...personalInfo,
      aboutMe: parsedData?.personalInfo?.aboutMe || '',
      isSavedToDB: false,
    },
  };
  const transformedProfileObj: Partial<Record<SectionKeys, any>> = {
    additionalInfo: { ...additionalInfo },
    contactInfo: { ...contactInfo },
    jobPreference: { ...jobPreference },
    personalInfo: { ...personalInfo },
    residenceInfo: { ...residenceInfo },
  };
  return { parsedData: transformedObj, profileData: transformedProfileObj };
};
