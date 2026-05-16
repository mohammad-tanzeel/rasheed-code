import { parseDateToTimestamp } from './parseDateToTimestamp';

describe('parseDateToTimestamp', () => {
  it('should return null for undefined input', () => {
    expect(parseDateToTimestamp(undefined)).toBeNull();
  });

  it('should return null for null input', () => {
    expect(parseDateToTimestamp(null)).toBeNull();
  });

  it('should return null for empty string', () => {
    expect(parseDateToTimestamp('')).toBeNull();
  });

  it('should convert Date object to timestamp', () => {
    const date = new Date('2023-12-25T10:30:00.000Z');
    const timestamp = parseDateToTimestamp(date);

    expect(timestamp).toBe(date.getTime());
    expect(typeof timestamp).toBe('number');
  });

  it('should convert valid date string to timestamp', () => {
    const dateString = '2023-12-25T10:30:00.000Z';
    const expectedTimestamp = new Date(dateString).getTime();

    expect(parseDateToTimestamp(dateString)).toBe(expectedTimestamp);
  });

  it('should handle ISO date string format', () => {
    const isoString = '2023-12-25T10:30:00.000Z';
    const timestamp = parseDateToTimestamp(isoString);
    const expectedTimestamp = new Date(isoString).getTime();

    expect(timestamp).toBe(expectedTimestamp);
  });

  it('should handle different date string formats', () => {
    const testCases = ['2023-12-25', '12/25/2023', 'Dec 25, 2023', '2023-12-25 10:30:00', 'Mon Dec 25 2023'];

    testCases.forEach((dateString) => {
      const timestamp = parseDateToTimestamp(dateString);
      expect(typeof timestamp).toBe('number');
      expect(timestamp).toBeGreaterThan(0);
    });
  });

  it('should return null for invalid date string', () => {
    const invalidDates = ['invalid-date', 'not a date', '2023-13-45', '32/15/2023', 'abc123'];

    invalidDates.forEach((invalidDate) => {
      expect(parseDateToTimestamp(invalidDate)).toBeNull();
    });
  });

  it('should handle edge case dates', () => {
    const edgeCases = [
      { input: '1970-01-01T00:00:00.000Z', expected: 0 },
      { input: new Date(0), expected: 0 },
      { input: '2038-01-19T03:14:07.000Z', expected: 2147483647000 },
    ];

    edgeCases.forEach(({ input, expected }) => {
      expect(parseDateToTimestamp(input)).toBe(expected);
    });
  });

  it('should handle future dates', () => {
    const futureDate = '2030-01-01T00:00:00.000Z';
    const timestamp = parseDateToTimestamp(futureDate);

    expect(timestamp).toBeGreaterThan(Date.now());
  });

  it('should handle past dates', () => {
    const pastDate = '2020-01-01T00:00:00.000Z';
    const timestamp = parseDateToTimestamp(pastDate);

    expect(timestamp).toBeLessThan(Date.now());
  });

  it('should handle date with timezone offset', () => {
    const dateWithTimezone = '2023-12-25T10:30:00+05:00';
    const timestamp = parseDateToTimestamp(dateWithTimezone);

    expect(typeof timestamp).toBe('number');
    expect(timestamp).toBeGreaterThan(0);
  });

  it('should handle milliseconds precision', () => {
    const dateWithMs = '2023-12-25T10:30:00.123Z';
    const timestamp = parseDateToTimestamp(dateWithMs);

    expect(timestamp).not.toBeNull();
    if (timestamp !== null) {
      expect(timestamp % 1000).toBe(123);
    }
  });

  it('should handle leap year dates', () => {
    const leapYearDate = '2024-02-29T12:00:00.000Z';
    const timestamp = parseDateToTimestamp(leapYearDate);

    expect(typeof timestamp).toBe('number');
    expect(timestamp).toBeGreaterThan(0);
  });

  it('should return null for Date object with invalid time', () => {
    const invalidDate = new Date('invalid');
    expect(parseDateToTimestamp(invalidDate)).toBeNull();
  });

  it('should handle numeric string that represents timestamp', () => {
    // The function doesn't handle numeric strings as timestamps, it treats them as date strings
    // which results in null for pure numeric strings
    const numericString = '1703505000000';
    const timestamp = parseDateToTimestamp(numericString);

    expect(timestamp).toBeNull();
  });

  it('should maintain consistency with Date constructor', () => {
    const dateString = '2023-12-25T10:30:00.000Z';
    const manualDate = new Date(dateString);
    const parsedTimestamp = parseDateToTimestamp(dateString);

    expect(parsedTimestamp).toBe(manualDate.getTime());
  });

  it('should handle white space in date strings', () => {
    const dateWithSpaces = '  2023-12-25T10:30:00.000Z  ';
    const timestamp = parseDateToTimestamp(dateWithSpaces);

    // The function doesn't trim whitespace, so this will be null
    expect(timestamp).toBeNull();
  });
});
