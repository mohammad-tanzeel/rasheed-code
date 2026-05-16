import joi from '@hapi/joi';
import { LOOKUP_TYPES } from 'constants/uep';

const getLookup = joi.object({
  lookupType: joi
    .string()
    .required()
    .valid(...Object.keys(LOOKUP_TYPES)),
  parentId: joi.number().optional(),
  search: joi.string().optional(),
  lookupId: joi.string().optional(),
  pageNumber: joi.number().optional(),
  pageSize: joi.number().optional(),
  sortBy: joi.string().optional(),
});

const getEntities = joi
  .object({
    entityType: joi.number().optional(),
    search: joi.string().allow('', null).optional(),
  })
  .or('entityType', 'search');

export default {
  getLookup,
  getEntities,
};
