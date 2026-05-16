import 'config/environment/variables';

describe('adlockerinprogressEnvironment', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it('should export object with correct keys', () => {
    // eslint-disable-next-line global-require
    const serviceConfig = require('./adlockerinprogress').default;

    expect(serviceConfig).toMatchObject({
      baseUrl: expect.any(String),
      endpoints: {
        upsert: expect.any(String),
        retrieveGetId: expect.any(String),
      },
    });
  });

  it('should throw when there is a validation error', () => {
    jest.doMock('config/environment/variables', () => ({
      notValidKey: 'notValidKey',
    }));

    expect(() => {
      require('config/environment/adlockerinprogress');
    }).toThrowError();
  });
});
