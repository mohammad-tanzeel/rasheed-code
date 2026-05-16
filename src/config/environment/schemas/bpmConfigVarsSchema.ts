import joi from '@hapi/joi';
export const bpmConfigVarsSchema = joi
  .object({
    SERVICE_API_BASE_URL: joi.string().required(),
    SAS_EDUCATION_API_GATEWAY_KEY: joi.string().required(),
    SAS_ADU_UEP_API_GATEWAY_KEY: joi.string().required(),
    UEP_API_BASE_URL: joi.string().required(),
  })
  .unknown()
  .required();
