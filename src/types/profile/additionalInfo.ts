import { BaseType, FileAttachmentType, LocalizedString } from './common';

type NationalServiceStatus = {
  statusId: number;
  status: LocalizedString;
  gradeId: number;
  grade: LocalizedString;
  nationalServiceEvidenceDoc: FileAttachmentType;
  notApplicableReason?: string;
};

type CommunicationChannel = {
  communicationChannelId: number;
  channelName: LocalizedString;
};

export type AdditionalInfoSectionType = BaseType & {
  maritalStatusId: number;
  maritalStatus: LocalizedString;
  numberOfDependents: string;
  nationalServiceNotApplicableReason?: string;
  nationalServiceStatus: NationalServiceStatus;
  drivingLicenseTypeId: number;
  drivingLicenseType: LocalizedString;
  isPOD: boolean;
  disabilityType: { disabilityTypeId: number; disabilityTypeName: LocalizedString }[]; // or a specific type if known
  podCardNumber: string;
  isSsaEligibility: boolean;
  isStayUpdatedWithJobs: boolean;
  jobSearchDurationId: number;
  jobSearchDuration: LocalizedString;
  preferredCommunicationChannels: CommunicationChannel[];
};
export type AdditionalInfoPayloadType = Pick<AdditionalInfoSectionType, 'isPOD'> & {
  maritalStatusID: number;
  numberOfDependents: number;
  nationalServiceStatusID: number;
  drivingLicenseTypeID: number;
  isStayUpdatedWithJobs: boolean;
  isEligibleForSSA: boolean;
  jobSearchDurationID: number;
  preferredComChannelIds: number[];
  isInterestedInJobs: boolean;
  nationalServiceEvidenceDocSSKey: FileAttachmentType;
  podCardNumber?: string;
  disabilityTypeIds?: number[];
};
