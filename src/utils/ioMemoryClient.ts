import TammIoClientBuilder from '@tamm/io-client';
import tammLogger from 'utils/logger';
import serviceConfig from 'config/environment/service';

export const ioMemoryClient = TammIoClientBuilder({
  name: serviceConfig.projectName,
  logger: tammLogger.getService(),
  host: serviceConfig.ioMemory.host + serviceConfig.ioMemory.apolloEndpoint,
  headers: {
    [serviceConfig.authHeaders.internal]: serviceConfig.uep.apiGatewayKey,
  },
});
