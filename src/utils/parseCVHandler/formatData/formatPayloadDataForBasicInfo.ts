import { PersonalInfoPayloadType, PersonalInfoSectionType } from 'types/profile/personalInfo';

const formatPayloadDataForBasicInfo = (sectionData: PersonalInfoSectionType, payload: PersonalInfoPayloadType) => {
  const { personalPhoto } = payload;
  let tempPayload: any = { ...payload };
  if (typeof personalPhoto === 'string') {
    delete tempPayload.personalPhoto;
  }
  return {
    ...sectionData,
    ...tempPayload,
  };
};
export default formatPayloadDataForBasicInfo;
