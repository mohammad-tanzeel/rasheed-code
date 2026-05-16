import tammLogger from '@tamm/logger';
import config from 'config/environment/service';
import { RequestMock } from 'utils/types';
const { projectName, log } = config;

export const includesFn = (req: RequestMock | { logUuid: string }) => ({
  logUuid: req.logUuid,
});

const tammLoggerLocal = tammLogger({ projectName, log });
export const getMiddleware = () => tammLoggerLocal.getMiddleware({ includesFn });

export default tammLoggerLocal;
