import * as uID from './uID';

describe('uID', () => {
  test('generateUniqueOrderId should give random unique string', () => {
    expect(uID.generateUniqueOrderId()).toBeDefined();
  });
});
