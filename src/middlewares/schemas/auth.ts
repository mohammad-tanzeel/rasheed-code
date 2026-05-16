import joi from '@hapi/joi';

const gatewayKeyHeader = joi
  .object({
    'x-gateway-apikey': joi.string().required(),
  })
  .unknown(true);
const header = joi
  .object({
    authorization: joi.string().required(),
    'auth-third-party-token': joi.string().required(),
  })
  .unknown(true); // Allow other headers but don't validate them;

export default {
  header,
  gatewayKeyHeader,
};
