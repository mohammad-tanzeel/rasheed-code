import formatPayloadDataForAdditionalInfo from './formatPayloadDataForAdditionalInfo';
describe('formatPayloadDataForAdditionalInfo', () => {
  let payload: Record<string, any>;
  beforeEach(() => {
    payload = {
      maritalStatusID: 100003,
      numberOfDependents: 2,
      nationalServiceStatusID: 100670,
      drivingLicenseTypeID: 100007,
      isStayUpdatedWithJobs: true,
      isPOD: false,
      isEligibleForSSA: false,
      jobSearchDurationID: 100694,
      preferredComChannelIds: [100739, 100741],
      isInterestedInJobs: true,
      nationalServiceEvidenceDocSSKey: {
        fileId: '865b45f1-7cbb-4d8b-acf4-dd6495e6337f',
        fileSSKey: '865b45f1-7cbb-4d8b-acf4-dd6495e6337f',
        fileName: 'no_experience_cv.pdf',
        fileType: 'application/pdf',
        size: 2664,
        documentTypeId: 2507,
      },
      militaryServiceGradeID: 100674,
    };
  });
  it('should format additional info', () => {
    expect(formatPayloadDataForAdditionalInfo(payload)).toMatchSnapshot();
  });
});
