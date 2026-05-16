import joi from '@hapi/joi';

const createNomination = joi.object({
  jobSSKey: joi.string().required(),
});

export default {
  createNomination,
};
