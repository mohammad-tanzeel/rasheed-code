import { convertBase64ToFile } from './downloadHelper';

describe('convertBase64ToFile', () => {
  it('should convert to buffer if string parsed in', () => {
    expect(convertBase64ToFile('abc').toJSON()).toEqual({
      data: [105, 183],
      type: 'Buffer',
    });
  });

  it('should convert empty string to buffer if nothing passed in', () => {
    expect(convertBase64ToFile().toJSON()).toEqual({
      data: [62, 183, 175, 137, 236],
      type: 'Buffer',
    });
  });
});
