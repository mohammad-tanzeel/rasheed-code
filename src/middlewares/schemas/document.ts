import joi from '@hapi/joi';
import { DOCUMENT_TYPES } from 'constants/uep';

const download = joi.object({
  fileSSkey: joi.string().required(),
  download: joi.boolean().optional(),
  fileName: joi.string().optional(),
});

const entityLogoDownload = joi.object({
  fileSSkey: joi.string().required(),
  download: joi.boolean().optional(),
});

const upload = joi.object({
  documentType: joi
    .string()
    .required()
    .valid(...Object.keys(DOCUMENT_TYPES)),
  fileName: joi.string().required(),
  fileId: joi.string().required(),
});

export default {
  download,
  entityLogoDownload,
  upload,
};
