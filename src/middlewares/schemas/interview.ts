import joi from '@hapi/joi';
const fetchInterviews = joi.object({
  page: joi.number().optional().default('1'),
  jobSSKey: joi.string().required(),
});
export default {
  fetchInterviews,
};
