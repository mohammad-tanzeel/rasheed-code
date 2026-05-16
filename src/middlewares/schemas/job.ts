import joi from '@hapi/joi';

const SORT_OPTIONS = {
  RECENT: 'Newly',
  TOP_MATCHING: 'TopMatching',
};
const jobPayload = {
  page: joi.number().default(1),
  pageSize: joi.number().default(10),
  sortBy: joi.string().valid(SORT_OPTIONS.RECENT).default(SORT_OPTIONS.RECENT),
  sortType: joi.string().valid('asc', 'desc').default('desc'),
  filters: joi.object({
    searchKeyword: joi.string().optional(),
    jobTitle: joi.string().optional(),
    vacancyTypeIds: joi.array().items(joi.number().required().strict()).min(1).optional(),
    entitySectorIds: joi.array().items(joi.number().required().strict()).optional(),
    entityIndustryIds: joi.array().items(joi.number().required().strict()).optional(),
    emiratesIds: joi.array().items(joi.number().required().strict()).min(1).optional(),
    jobCitiesIds: joi.array().items(joi.number().required().strict()).min(1).optional(),
    careerLevelIds: joi.array().items(joi.number().required().strict()).min(1).optional(),
    jobTypeIds: joi.array().items(joi.number().required().strict()).optional(),
    trainingTypeIds: joi.array().items(joi.number().required().strict()).min(1).optional(),
    salaryRange: joi.number().optional(),
    minMatchingScore: joi.number().integer().max(100).min(0).optional(),
    showOnlyNominated: joi.boolean().default(false),
    showOnlyWishlist: joi.boolean().default(false),
  }),
};
const getJobsSchema = joi.object({
  ...jobPayload,
  sortBy: joi
    .string()
    .valid(...Object.values(SORT_OPTIONS))
    .default(SORT_OPTIONS.TOP_MATCHING),
});

const discoverJobsSchema = joi.object({
  ...jobPayload,
});

const getJobDetailsSchema = joi.object({
  jobId: joi.string().required(),
});

const generalSearchSchema = joi.object({
  pageNumber: joi.number().optional().strict(false),
  pageSize: joi.number().optional().strict(false),
  searchKeyword: joi.string().required().allow(''),
});

export default {
  getJobsSchema,
  discoverJobsSchema,
  getJobDetailsSchema,
  generalSearchSchema,
};
