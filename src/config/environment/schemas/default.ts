import joi from '@hapi/joi';

export const defaultSchema = joi
  .object({
    PROJECT_NAME: joi.string().required(),
    LOG_LEVEL: joi.string().valid('fatal', 'error', 'warn', 'info', 'debug').default('debug'),
    LOG_PATH: joi.string().when('LOG_TYPES', {
      is: joi.array().items(joi.string().valid('file')),
      then: joi.string().required(),
      otherwise: joi.string().allow('').optional(),
    }),
    LOG_TYPES: joi.array().min(1).required(),
  })
  .unknown()
  .required();
