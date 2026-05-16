import { CV_PARSER_SECTIONS } from 'types/cvParsing';
import { CV_PARSER_CONFIGURATION } from './constants';

describe('parseCVHandler/constants', () => {
  describe('CV_PARSER_SECTIONS', () => {
    it('should have all required section keys', () => {
      expect(CV_PARSER_SECTIONS.BASIC).toBe('personalInfo');
      expect(CV_PARSER_SECTIONS.SKILLS).toBe('skills');
      expect(CV_PARSER_SECTIONS.CONTACT).toBe('contactInfo');
      expect(CV_PARSER_SECTIONS.RESIDENCE).toBe('residenceInfo');
      expect(CV_PARSER_SECTIONS.EXPERIENCE).toBe('jobExperience');
      expect(CV_PARSER_SECTIONS.EDUCATION).toBe('education');
      expect(CV_PARSER_SECTIONS.ADDITIONAL_INFO).toBe('additionalInfo');
      expect(CV_PARSER_SECTIONS.JOB_PREF).toBe('jobPreference');
      expect(CV_PARSER_SECTIONS.CERTIFICATE).toBe('certificate');
      expect(CV_PARSER_SECTIONS.LANGUAGE).toBe('language');
    });

    it('should have unique values for all sections', () => {
      const values = Object.values(CV_PARSER_SECTIONS);
      const uniqueValues = [...new Set(values)];
      expect(values.length).toBe(uniqueValues.length);
    });
  });

  describe('CV_PARSER_CONFIGURATION', () => {
    it('should have configuration for all sections', () => {
      const sectionKeys = Object.values(CV_PARSER_SECTIONS);
      sectionKeys.forEach((sectionKey) => {
        expect(CV_PARSER_CONFIGURATION[sectionKey]).toBeDefined();
      });
    });

    it('should have API configuration for all sections', () => {
      Object.values(CV_PARSER_CONFIGURATION).forEach((config) => {
        expect(config.api).toBeDefined();
        expect(config.api.endpoint).toBeDefined();
        expect(config.api.method).toBeDefined();
        expect(config.api.validationSchema).toBeDefined();
      });
    });

    it('should have correct structure for skills section', () => {
      const skillsConfig = CV_PARSER_CONFIGURATION[CV_PARSER_SECTIONS.SKILLS];
      expect(skillsConfig.api.method).toBe('PUT');
      expect(skillsConfig.lookups).toBeUndefined();
      expect(skillsConfig.autoPrimaryKey).toBeUndefined();
    });

    it('should have correct structure for experience section', () => {
      const experienceConfig = CV_PARSER_CONFIGURATION[CV_PARSER_SECTIONS.EXPERIENCE];
      expect(experienceConfig.api.method).toBe('PUT');
      expect(experienceConfig.autoPrimaryKey).toBeDefined();
      if (experienceConfig.autoPrimaryKey) {
        expect(experienceConfig.autoPrimaryKey.get).toBe('experienceSSKey');
        expect(experienceConfig.autoPrimaryKey.post).toBe('experienceSSkey');
      }
      expect(experienceConfig.lookups).toBeDefined();
      expect(experienceConfig.entity).toBeDefined();
    });

    it('should have correct structure for basic info section', () => {
      const basicConfig = CV_PARSER_CONFIGURATION[CV_PARSER_SECTIONS.BASIC];
      expect(basicConfig.api.method).toBe('PUT');
      expect(basicConfig.lookups).toBeUndefined();
      expect(basicConfig.autoPrimaryKey).toBeUndefined();
    });

    it('should have lookup type IDs defined for sections with lookups', () => {
      const sectionsWithLookups = [
        CV_PARSER_SECTIONS.EXPERIENCE,
        CV_PARSER_SECTIONS.EDUCATION,
        CV_PARSER_SECTIONS.CERTIFICATE,
        CV_PARSER_SECTIONS.LANGUAGE,
        CV_PARSER_SECTIONS.RESIDENCE,
        CV_PARSER_SECTIONS.ADDITIONAL_INFO,
      ];

      sectionsWithLookups.forEach((sectionKey) => {
        const config = CV_PARSER_CONFIGURATION[sectionKey];
        if (config.lookups) {
          Object.values(config.lookups).forEach((lookup: any) => {
            expect(lookup.lookupTypeId).toBeDefined();
            expect(typeof lookup.lookupTypeId).toBe('number');
          });
        }
      });
    });

    it('should have getValue property for all lookups', () => {
      Object.values(CV_PARSER_CONFIGURATION).forEach((config) => {
        if (config.lookups) {
          Object.values(config.lookups).forEach((lookup: any) => {
            expect(lookup.getValue).toBeDefined();
            expect(typeof lookup.getValue).toBe('string');
          });
        }
      });
    });
  });
});
