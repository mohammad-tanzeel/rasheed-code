import { OTHER_CERTICATION_TITLE_ID, OTHER_INSTITUTE_ID } from 'constants/uep';
import { CertificateType } from 'types/profile/certificate';

export const formatPayloadForCertificate = (certificate: CertificateType) => {
  if (certificate.isSavedToDB) {
    return null;
  }
  const {
    certificationTitleId,
    otherCertificationTitle,
    countryId,
    certificationTypeId,
    completionDate,
    doesExpires,
    expiryDate,
    certificateScore,
    instituteId,
    otherInstitute,
    certificationCopy,
  } = certificate;
  return {
    certificationTitleID: certificationTitleId || OTHER_CERTICATION_TITLE_ID,
    ...(otherCertificationTitle ? { otherCertificationTitle } : {}),
    certificationTypeID: certificationTypeId,
    ...(completionDate ? { completionDate } : {}),
    doesThisCertificateExpire: !!doesExpires,
    ...(expiryDate ? { expiryDate } : {}),
    ...(certificateScore ? { certificateScore } : {}),
    instituteID: instituteId || OTHER_INSTITUTE_ID,
    ...(otherInstitute ? { otherInstitute } : {}),
    countryID: countryId,
    certificationCopyDocumentSSKey:
      typeof certificationCopy === 'string' ? certificationCopy : certificationCopy?.fileSSKey || '',
  };
};
