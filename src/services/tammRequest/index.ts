import tammRequest from '@tamm/request';
import tammLogger from 'utils/logger';
import config from 'config/environment/service';

const logger = tammLogger.getService();

export default tammRequest({ appName: config.projectName, logger });
