import { config } from 'dotenv';

config();

const variables: Record<string, string | undefined | string[]> = { ...process.env };

variables.LOG_TYPES =
  variables.LOG_TYPES && typeof variables.LOG_TYPES === 'string' ? variables.LOG_TYPES.split(',') : ['console'];

export default variables;
