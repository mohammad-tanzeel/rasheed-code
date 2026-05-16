import adlService from './index';
import upsert from './upsert';

jest.mock('./upsert');

describe('adlService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should export upsert function', () => {
    expect(adlService).toHaveProperty('upsert');
    expect(adlService.upsert).toBe(upsert);
  });

  it('should have correct structure', () => {
    expect(typeof adlService).toBe('object');
    expect(typeof adlService.upsert).toBe('function');
  });

  it('should only export upsert function', () => {
    const keys = Object.keys(adlService);
    expect(keys).toHaveLength(1);
    expect(keys).toContain('upsert');
  });
});
