import { toTitleCase } from './';

jest.mock('lodash/get');

describe('/takafo/utils/toTitleCase', () => {
  it('should convert a string to title case', () => {
    const result1 = toTitleCase('lorem ipsum dolor sit amet');
    expect(result1).toEqual('Lorem Ipsum Dolor Sit Amet');

    const result2 = toTitleCase('LOREM IPSUM DOLOR SIT AMET');
    expect(result2).toEqual('Lorem Ipsum Dolor Sit Amet');

    const result3 = toTitleCase('lorem.ipsum.dolor.sit.amet');
    expect(result3).toEqual('LOREM.IPSUM.DOLOR.SIT.AMET');
  });
});
