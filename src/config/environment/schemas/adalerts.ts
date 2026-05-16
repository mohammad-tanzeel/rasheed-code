import joi from '@hapi/joi';

export const adalertsSchema = joi
  .object({
    ADALERTS_HOST: joi.string().required(),
    ADALERTS_EMAIL_ENDPOINT: joi.string().required(),
    ADALERTS_EMAIL_ENDPOINT_ATTACHMENT: joi.string().required(),
    ADALERTS_EMAIL_FEEDBACK_TO: joi
      .string()
      .email({
        multiple: true,
      })
      .required(),
    ADALERTS_EMAIL_FEEDBACK_FROM: joi.string().required(),
    ADALERTS_EMAIL_FEEDBACK_TEMPLATE: joi.string().required(),
  })
  .unknown()
  .required();
