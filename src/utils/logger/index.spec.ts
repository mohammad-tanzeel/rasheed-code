import * as TammLogger from './index';
describe('TammLogger', () => {
  test('TammloggerLocal should return a function', () => {
    const res = TammLogger.getMiddleware();
    expect(res).toBeDefined();
  });
  test('Get Middleware should return middle ware function', () => {
    const res = TammLogger.getMiddleware();
    expect(res).toBeDefined();
  });

  it('should return an object with the logUuid property', () => {
    const req = { logUuid: 'test-uuid' };
    const result = TammLogger.includesFn(req);
    expect(result).toEqual({ logUuid: 'test-uuid' });
  });
});
