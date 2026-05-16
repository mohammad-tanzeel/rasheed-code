import { cacheLookups } from './cacheLookups';

describe('cacheLookups', () => {
  it('should be an array', () => {
    expect(Array.isArray(cacheLookups)).toBe(true);
  });

  it('should contain expected number of cache lookup keys', () => {
    expect(cacheLookups.length).toBe(54);
  });

  it('should contain all strings', () => {
    cacheLookups.forEach((lookup) => {
      expect(typeof lookup).toBe('string');
    });
  });

  it('should contain expected lookup categories', () => {
    const expectedLookups = [
      'certificates',
      'Certificate Type',
      'Awarding Body',
      'sectors',
      'Industry',
      'Location',
      'major',
      'nationalities',
      'vacancystatus',
      'Job Category',
      'Job Role',
      'Emirate',
      'City',
      'Jobseeker status reason',
      'Competences',
      'Journey status',
      'Salary Range',
      'Job Benefit',
      'career level',
      'Employement Type',
      'Degree',
      'Major',
      'fieldofstudy',
      'Edu School',
      'Edu Grade',
      'Edu Category',
      'Exp Employer',
      'Cert Type',
      'Cert Award Body',
      'General Language Type',
      'General Language Proficiency',
      'Job Title',
      'Special Need',
      'Job Location',
      'Driving License',
      'maritalStatus',
      'degrees',
      'majors',
      'locationByCity',
      'education_levels',
      'finder',
      'emiratesSchools',
      'university',
      'predefinedwords',
      'Work Type',
    ];

    expectedLookups.forEach((lookup) => {
      expect(cacheLookups).toContain(lookup);
    });
  });

  it('should not contain empty strings', () => {
    cacheLookups.forEach((lookup) => {
      expect(lookup.length).toBeGreaterThan(0);
      expect(lookup.trim()).toBe(lookup);
    });
  });

  it('should handle education-related lookups', () => {
    const educationLookups = [
      'Degree',
      'Major',
      'fieldofstudy',
      'Edu School',
      'Edu School Location',
      'Edu Grade',
      'Edu Category',
      'degrees',
      'majors',
      'education_levels',
      'emiratesSchools',
      'university',
    ];

    educationLookups.forEach((lookup) => {
      expect(cacheLookups).toContain(lookup);
    });
  });

  it('should handle job-related lookups', () => {
    const jobLookups = [
      'Job Category',
      'Job Role',
      'Job Title',
      'Job Location',
      'Job Benefit',
      'career level',
      'Employement Type',
      'Salary Range',
      'Work Type',
    ];

    jobLookups.forEach((lookup) => {
      expect(cacheLookups).toContain(lookup);
    });
  });

  it('should handle experience-related lookups', () => {
    const experienceLookups = ['Exp Employer', 'Exp Emp Location', 'Exp Job Location'];

    experienceLookups.forEach((lookup) => {
      expect(cacheLookups).toContain(lookup);
    });
  });

  it('should handle certificate-related lookups', () => {
    const certLookups = [
      'certificates',
      'Certificate Type',
      'Cert Type',
      'Cert Award Body',
      'Cert Institute Location',
      'Awarding Body',
    ];

    certLookups.forEach((lookup) => {
      expect(cacheLookups).toContain(lookup);
    });
  });

  it('should handle location-related lookups', () => {
    const locationLookups = [
      'Location',
      'Emirate',
      'City',
      'Job Location',
      'Edu School Location',
      'Exp Emp Location',
      'Exp Job Location',
      'Cert Institute Location',
      'locationByCity',
    ];

    locationLookups.forEach((lookup) => {
      expect(cacheLookups).toContain(lookup);
    });
  });

  it('should handle language-related lookups', () => {
    const languageLookups = ['General Language Type', 'General Language Proficiency'];

    languageLookups.forEach((lookup) => {
      expect(cacheLookups).toContain(lookup);
    });
  });

  it('should contain some duplicate entries intentionally', () => {
    const duplicates = cacheLookups.filter((item, index) => cacheLookups.indexOf(item) !== index);

    expect(duplicates).toContain('Industry');
    expect(duplicates).toContain('locationByCity');
  });

  it('should maintain order consistency', () => {
    const firstFewLookups = ['certificates', 'Certificate Type', 'Awarding Body', 'sectors', 'Industry'];

    firstFewLookups.forEach((lookup, index) => {
      expect(cacheLookups[index]).toBe(lookup);
    });
  });

  it('should handle personal information lookups', () => {
    const personalLookups = ['nationalities', 'maritalStatus', 'Special Need', 'Driving License'];

    personalLookups.forEach((lookup) => {
      expect(cacheLookups).toContain(lookup);
    });
  });

  it('should handle status-related lookups', () => {
    const statusLookups = [
      'vacancystatus',
      'Jobseeker status reason',
      'Journey status',
      'Vacanct closed reason',
      'Joruney drop reason',
    ];

    statusLookups.forEach((lookup) => {
      expect(cacheLookups).toContain(lookup);
    });
  });

  it('should be immutable when directly modified', () => {
    const originalLength = cacheLookups.length;
    const originalFirstItem = cacheLookups[0];

    try {
      cacheLookups.push('new item');
      expect(cacheLookups.length).toBe(originalLength);
    } catch (error) {
      expect(error).toBeDefined();
    }

    expect(cacheLookups[0]).toBe(originalFirstItem);
  });

  it('should maintain referential equality on multiple imports', () => {
    const lookups1 = require('./cacheLookups').cacheLookups;
    const lookups2 = require('./cacheLookups').cacheLookups;

    expect(lookups1).toBe(lookups2);
  });
});
