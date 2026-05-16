import { BaseType, FileAttachmentType, LocalizedString } from './common';

export type CertificateType = BaseType & {
  certificateSSKey: string;

  certificationTitleId: number;
  certificationTitle: LocalizedString;
  otherCertificationTitle: string;

  certificationTypeId: number;
  certificationType: LocalizedString;

  completionDate: string; // ISO format or empty string
  doesExpires: boolean;
  expiryDate: string; // ISO format or empty string

  certificateScore: string;

  instituteId: number;
  institute: LocalizedString;
  otherInstitute: string;

  countryId: number;
  country: LocalizedString;
  certificationCopy?: string | FileAttachmentType;
};

export type CertificateSectionType = BaseType & { items: Record<string, CertificateType>; hasCertificate: boolean };
