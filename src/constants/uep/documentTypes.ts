const defaultAllowedImageTypes = ['jpg', 'png'];
const defaultAllowedFileTypes = [...defaultAllowedImageTypes, 'pdf'];

export const DOCUMENT_TYPES = {
  certificate: { fileId: 2502, allowedFileTypes: [...defaultAllowedFileTypes] },
  cv: { fileId: 2501, allowedFileTypes: ['pdf', 'docx'] },
  general: { fileId: 2505, allowedFileTypes: [...defaultAllowedFileTypes] },
  'user-image': { fileId: 2504, allowedFileTypes: [...defaultAllowedImageTypes] },
  'national-service-evidence-doc': { fileId: 2507, allowedFileTypes: [...defaultAllowedFileTypes] },
  'authorization-letter': { fileId: 2506, allowedFileTypes: [...defaultAllowedFileTypes] },
} as const;

export type DocumentType = keyof typeof DOCUMENT_TYPES;
