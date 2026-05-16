const formatPayloadDataForAdditionalInfo = (data: Record<string, any>) => {
  return {
    ...data,
    nationalServiceStatus: {
      statusId: data.nationalServiceStatusID,
      status: {
        ...data.nationalServiceStatus,
      },
      gradeId: data.militaryServiceGradeID,
      grade: {
        ...data.militaryServiceGrade,
      },
      nationalServiceEvidenceDoc: {
        ...data.nationalServiceEvidenceDoc,
      },
    },
  };
};
export default formatPayloadDataForAdditionalInfo;
