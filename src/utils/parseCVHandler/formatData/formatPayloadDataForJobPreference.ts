const formatPayloadDataForJobPreference = (data: Record<string, any>) => {
  const { willingToLearnNewSkillsId } = data;
  return {
    ...data,
    willingToLearnNewSkillId: willingToLearnNewSkillsId,
  };
};
export default formatPayloadDataForJobPreference;
