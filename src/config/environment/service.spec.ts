import 'config/environment/variables';

describe('serviceEnvironment', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it('should export object with correct keys', () => {
    // eslint-disable-next-line global-require
    const serviceConfig = require('./service').default;

    expect(serviceConfig).toMatchObject({
      aduUnitId: expect.any(String),
      env: expect.any(String),
      log: {
        level: expect.any(String),
        directory: expect.any(String),
        types: expect.arrayContaining([expect.any(String)]),
      },
      port: expect.any(Number),
      baseApiUrl: expect.any(String),
      authHeaders: {
        internal: expect.any(String),
        external: expect.any(String),
      },
      io: {
        host: expect.any(String),
        apolloEndpoint: expect.any(String),
      },
      smartpass: {
        host: {
          private: expect.any(String),
        },
        endpoints: {
          userInfoEndpoint: expect.any(String),
        },
      },
    });
  });

  it('should throw when there is a validation error', () => {
    jest.doMock('config/environment/variables', () => ({
      notValidKey: 'notValidKey',
    }));

    expect(() => {
      // eslint-disable-next-line global-require
      require('config/environment/service');
    }).toThrowError();
  });
});
