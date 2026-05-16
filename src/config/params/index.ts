import joi from '@hapi/joi';

export default {
  serviceEndpoint: {
    body: {
      journey: joi.string().required(),
    },
  },
};
