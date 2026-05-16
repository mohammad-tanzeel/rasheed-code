import joi from '@hapi/joi';

import { defaultSchema } from 'config/environment/schemas';

export const serviceSchema = defaultSchema.append({
  ADU_UNIT_ID: joi.string().required(),
  // make sure you update
  NODE_ENV: joi.string().valid('test', 'development', 'production').default('development'),
  NODE_TLS_REJECT_UNAUTHORIZED: joi.number().valid(0, 1).default(1),
  PORT: joi.number().default(3000),
  SWAGGER_PORT: joi.number().default(3001),
  BASE_API_URL: joi.string().default(''),
  SERVICE_API_HEADER_INTERNAL: joi.string().required(),
  SERVICE_API_HEADER_EXTERNAL: joi.string().required(),
  IO_SERVICE_HOST: joi.string().required(),
  IO_SERVICE_APOLLO_ENDPOINT: joi.string().required(),
  IO_MEMORY_SERVICE_HOST: joi.string().required(),
  IO_MEMORY_SERVICE_APOLLO_ENDPOINT: joi.string().required(),
  SMARTPASS_PRIVATE_BASE: joi.string().required(),
  SMARTPASS_USER_INFO_ENDPOINT: joi.string().required(),
  TAMM_URL: joi.string().required(),
  DOCUMENT_SERVICE_HOST: joi.string().required(),
  DOCUMENT_SERVICE_ENDPOINT: joi.string().required(),
  PUBLIC_URL: joi.string().required(),
  API_CENTRASITE_HEADER: joi.string().required(),
  PF_API_SERVICE_KEY: joi.string().required(),
  PF_API_CONSUMER_ENTITY: joi.string().required(),
  // MOHRE_X_GATEWAY_API_KEY: joi.string().required(),
  API_MOHRE_GATEWAY_HEADER: joi.string().required(),
});
