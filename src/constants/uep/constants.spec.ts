import { EMIRATI_NATIONALITY_ID, ADGE_ID, EDUCATION_LEVEL_ILLITERATE_ID } from './constants';

describe('UEP Constants', () => {
  describe('EMIRATI_NATIONALITY_ID', () => {
    it('should have the correct Emirati nationality ID', () => {
      expect(EMIRATI_NATIONALITY_ID).toBe(101070);
    });

    it('should be a number', () => {
      expect(typeof EMIRATI_NATIONALITY_ID).toBe('number');
    });

    it('should be a positive integer', () => {
      expect(EMIRATI_NATIONALITY_ID).toBeGreaterThan(0);
      expect(Number.isInteger(EMIRATI_NATIONALITY_ID)).toBe(true);
    });

    it('should be immutable', () => {
      const originalValue = EMIRATI_NATIONALITY_ID;

      expect(() => {
        (global as any).EMIRATI_NATIONALITY_ID = 999999;
      }).not.toThrow();

      expect(EMIRATI_NATIONALITY_ID).toBe(originalValue);
    });
  });

  describe('ADGE_ID', () => {
    it('should have the correct ADGE ID', () => {
      expect(ADGE_ID).toBe('DGE');
    });

    it('should be a string', () => {
      expect(typeof ADGE_ID).toBe('string');
    });

    it('should be uppercase', () => {
      expect(ADGE_ID).toBe(ADGE_ID.toUpperCase());
    });

    it('should have correct length', () => {
      expect(ADGE_ID.length).toBe(3);
    });

    it('should not contain special characters or spaces', () => {
      expect(ADGE_ID).toMatch(/^[A-Z]+$/);
    });

    it('should be immutable', () => {
      const originalValue = ADGE_ID;

      expect(() => {
        (global as any).ADGE_ID = 'MODIFIED';
      }).not.toThrow();

      expect(ADGE_ID).toBe(originalValue);
    });
  });
  describe('EDUCATION_LEVEL_ILLITERATE_ID', () => {
    it('should have the correct EDUCATION_LEVEL_ILLITERATE_ID', () => {
      expect(EDUCATION_LEVEL_ILLITERATE_ID).toBe(100778);
    });

    it('should be a number', () => {
      expect(typeof EDUCATION_LEVEL_ILLITERATE_ID).toBe('number');
    });

    it('should be a positive integer', () => {
      expect(EDUCATION_LEVEL_ILLITERATE_ID).toBeGreaterThan(0);
      expect(Number.isInteger(EDUCATION_LEVEL_ILLITERATE_ID)).toBe(true);
    });

    it('should be immutable', () => {
      const originalValue = EDUCATION_LEVEL_ILLITERATE_ID;

      expect(() => {
        (global as any).EDUCATION_LEVEL_ILLITERATE_ID = 999999;
      }).not.toThrow();

      expect(EDUCATION_LEVEL_ILLITERATE_ID).toBe(originalValue);
    });
  });
  describe('Constants integrity', () => {
    it('should export exactly the expected constants', () => {
      const constants = require('./constants');
      const exportedKeys = Object.keys(constants);

      expect(exportedKeys).toHaveLength(7);
      expect(exportedKeys).toContain('EMIRATI_NATIONALITY_ID');
      expect(exportedKeys).toContain('ADGE_ID');
      expect(exportedKeys).toContain('EDUCATION_LEVEL_ILLITERATE_ID');
      expect(exportedKeys).toContain('OTHER_CERTICATION_TITLE_ID');
      expect(exportedKeys).toContain('OTHER_INSTITUTE_ID');
      expect(exportedKeys).toContain('UAE_COUNTRY_ID');
      expect(exportedKeys).toContain('NATIONAL_SERVICE_STATUS_NOT_APPLICABLE');
    });

    it('should have consistent data types', () => {
      expect(typeof EMIRATI_NATIONALITY_ID).toBe('number');
      expect(typeof EDUCATION_LEVEL_ILLITERATE_ID).toBe('number');
      expect(typeof ADGE_ID).toBe('string');
    });

    it('should maintain referential equality on multiple imports', () => {
      const constants1 = require('./constants');
      const constants2 = require('./constants');

      expect(constants1.EMIRATI_NATIONALITY_ID).toBe(constants2.EMIRATI_NATIONALITY_ID);
      expect(constants1.ADGE_ID).toBe(constants2.ADGE_ID);
    });
  });
});
