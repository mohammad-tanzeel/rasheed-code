import config from 'config/environment/variables';
import { serviceSchema } from 'config/environment/schemas';

const { error, value: envVars } = serviceSchema.validate(config);

if (error) {
  throw new Error(`Service API config validation error: ${error.message}`);
}

export default {
  baseUrl: envVars.ADLOCKER_INPROGRESS_BASE_URL,
  endpoints: {
    upsert: envVars.ADLOCKER_INPROGRESS_ENDPOINT_UPSERT,
    retrieveGetId: envVars.ADLOCKER_INPROGRESS_ENDPOINT_RETRIEVE_GETID,
  },
};
