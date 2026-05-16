jest.mock('@tamm/request', () => jest.fn(() => jest.fn()));
jest.mock('utils/logger', () => ({
  getService: jest.fn(() => ({
    info: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
  })),
}));
jest.mock('config/environment/service', () => ({
  projectName: 'test-project',
}));

describe('tammRequest service', () => {
  it('should export a configured tammRequest instance', () => {
    const tammRequestService = require('./').default;

    expect(tammRequestService).toBeDefined();
    expect(typeof tammRequestService).toBe('function');
  });

  it('should initialize without errors', () => {
    expect(() => {
      require('./');
    }).not.toThrow();
  });

  it('should use mocked dependencies', () => {
    const tammRequest = require('@tamm/request');
    const tammLogger = require('utils/logger');
    const config = require('config/environment/service');

    expect(tammRequest).toBeDefined();
    expect(tammLogger.getService).toBeDefined();
    expect(config.projectName).toBe('test-project');
  });
});
