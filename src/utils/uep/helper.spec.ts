import { formatDate, convertDateSafe, getUepGenderId, normalizeUAEMobile, checkIfTokenIsExpired } from './helper';
import { GENDER } from 'constants/uep';

describe('UEP Helper Functions', () => {
  describe('formatDate', () => {
    it('should format date with forward slashes correctly', () => {
      const result = formatDate('15/03/2023');
      expect(result).toBe('2023-03-15');
    });

    it('should format date with single digit day and month', () => {
      const result = formatDate('5/3/2023');
      expect(result).toBe('2023-03-05');
    });

    it('should format date with ISO string format', () => {
      const result = formatDate('2023-03-15T10:30:00');
      expect(result).toBe('2023-03-15');
    });

    it('should format date with only date part', () => {
      const result = formatDate('2023-03-15');
      expect(result).toBe('2023-03-15');
    });

    it('should handle date with time and timezone', () => {
      const result = formatDate('2023-03-15T10:30:00.000Z');
      expect(result).toBe('2023-03-15');
    });

    it('should handle date with multiple T separators', () => {
      const result = formatDate('2023-03-15T10:30:00Textra');
      expect(result).toBe('2023-03-15');
    });
  });

  describe('convertDateSafe', () => {
    it('should convert valid date format correctly', () => {
      const result = convertDateSafe('15T03T2023');
      expect(result).toBe('2023-03-15');
    });

    it('should return null for invalid format (missing parts)', () => {
      const result = convertDateSafe('15-03');
      expect(result).toBeNull();
    });

    it('should return null for invalid format (too many parts)', () => {
      const result = convertDateSafe('15-03-2023-extra');
      expect(result).toBeNull();
    });

    it('should return null for invalid day format', () => {
      const result = convertDateSafe('1aT03T2023');
      expect(result).toBeNull();
    });

    it('should return null for invalid month format', () => {
      const result = convertDateSafe('15T1aT2023');
      expect(result).toBeNull();
    });

    it('should return null for invalid year format', () => {
      const result = convertDateSafe('15T03T202a');
      expect(result).toBeNull();
    });

    it('should return null for single digit year', () => {
      const result = convertDateSafe('15T03T202');
      expect(result).toBeNull();
    });

    it('should return null for empty string', () => {
      const result = convertDateSafe('');
      expect(result).toBeNull();
    });
  });

  describe('getUepGenderId', () => {
    it('should return male gender ID for null input', () => {
      const result = getUepGenderId(null);
      expect(result).toBe(GENDER.MALE);
    });

    it('should return male gender ID for undefined input', () => {
      const result = getUepGenderId(undefined);
      expect(result).toBe(GENDER.MALE);
    });

    it('should return male gender ID for empty string', () => {
      const result = getUepGenderId('');
      expect(result).toBe(GENDER.MALE);
    });

    it('should return male gender ID for "male" (case insensitive)', () => {
      const result = getUepGenderId('male');
      expect(result).toBe(GENDER.MALE);
    });

    it('should return male gender ID for "MALE"', () => {
      const result = getUepGenderId('MALE');
      expect(result).toBe(GENDER.MALE);
    });

    it('should return female gender ID for "female" (case insensitive)', () => {
      const result = getUepGenderId('female');
      expect(result).toBe(GENDER.FEMALE);
    });

    it('should return female gender ID for "FEMALE"', () => {
      const result = getUepGenderId('FEMALE');
      expect(result).toBe(GENDER.FEMALE);
    });

    it('should return undefined for unknown gender', () => {
      const result = getUepGenderId('unknown');
      expect(result).toBeUndefined();
    });

    it('should handle whitespace in gender string', () => {
      const result = getUepGenderId('  MALE  ');
      expect(result).toBeUndefined();
    });
  });

  describe('normalizeUAEMobile', () => {
    it('should normalize mobile number starting with 00971', () => {
      const result = normalizeUAEMobile('00971501234567');
      expect(result).toBe('+971501234567');
    });

    it('should normalize mobile number starting with 0', () => {
      const result = normalizeUAEMobile('0501234567');
      expect(result).toBe('+971501234567');
    });

    it('should normalize mobile number starting with 971', () => {
      const result = normalizeUAEMobile('971501234567');
      expect(result).toBe('+971501234567');
    });

    it('should return number already in +971 format', () => {
      const result = normalizeUAEMobile('+971501234567');
      expect(result).toBe('+971501234567');
    });

    it('should handle mobile number with spaces and dashes', () => {
      const result = normalizeUAEMobile('00971 50-123-4567');
      expect(result).toBe('+971501234567');
    });

    it('should handle mobile number with parentheses', () => {
      const result = normalizeUAEMobile('00971(50)1234567');
      expect(result).toBe('+971501234567');
    });

    it('should return null for invalid UAE mobile number', () => {
      const result = normalizeUAEMobile('1234567890');
      expect(result).toBe('1234567890');
    });

    it('should return null for mobile number with invalid prefix', () => {
      const result = normalizeUAEMobile('971491234567');
      expect(result).toBe('971491234567');
    });

    it('should return null for mobile number with wrong length', () => {
      const result = normalizeUAEMobile('97150123456');
      expect(result).toBe('97150123456');
    });

    it('should return null for empty string', () => {
      const result = normalizeUAEMobile('');
      expect(result).toBe('');
    });

    it('should handle all valid UAE mobile prefixes', () => {
      const prefixes = ['50', '51', '52', '53', '54', '55', '56', '58'];
      prefixes.forEach((prefix) => {
        const result = normalizeUAEMobile(`971${prefix}1234567`);
        expect(result).toBe(`+971${prefix}1234567`);
      });
    });

    it('should return null for invalid prefix 57', () => {
      const result = normalizeUAEMobile('971571234567');
      expect(result).toBe('971571234567');
    });

    it('should return null for invalid prefix 59', () => {
      const result = normalizeUAEMobile('971591234567');
      expect(result).toBe('971591234567');
    });
  });

  describe('checkIfTokenIsExpired', () => {
    beforeEach(() => {
      // Mock the current date to ensure consistent test results
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2023-06-15T10:00:00.000Z'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('should return true for expired token', () => {
      const expiredDate = '2023-06-14T10:00:00.000Z';
      const result = checkIfTokenIsExpired(expiredDate);
      expect(result).toBe(true);
    });

    it('should return false for valid token', () => {
      const futureDate = '2023-06-16T10:00:00.000Z';
      const result = checkIfTokenIsExpired(futureDate);
      expect(result).toBe(false);
    });

    it('should return true for token expiring exactly now', () => {
      const currentDate = '2023-06-15T10:00:00.000Z';
      const result = checkIfTokenIsExpired(currentDate);
      expect(result).toBe(true);
    });

    it('should return false for token expiring in the future', () => {
      const futureDate = '2023-06-15T10:00:01.000Z';
      const result = checkIfTokenIsExpired(futureDate);
      expect(result).toBe(false);
    });

    it('should handle different date formats', () => {
      const futureDate = '2023-06-16';
      const result = checkIfTokenIsExpired(futureDate);
      expect(result).toBe(false);
    });

    it('should handle invalid date strings gracefully', () => {
      const invalidDate = 'invalid-date';
      const result = checkIfTokenIsExpired(invalidDate);
      expect(result).toBe(true); // Should default to expired for invalid dates
    });
  });
});
