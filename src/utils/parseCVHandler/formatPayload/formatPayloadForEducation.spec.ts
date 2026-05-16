import { EducationType } from 'types/profile/education';
import { formatPayloadForEducation } from './formatPayloadForEducation';

describe('formatPayloadForEducation', () => {
  let data: EducationType;
  beforeEach(() => {
    data = {
      isSavedToDB: false,
      educationSSKey: '123',
      educationLevelId: 100785,
      educationLevel: {
        en: "Level 7: Bachelor's Degree",
        ar: 'المستوى 7: درجة البكالوريوس',
      },
      fieldOfStudyId: 118261,
      fieldOfStudy: {
        en: 'Arts & Design',
        ar: 'الفنون و التصميم',
      },
      specializationId: 0,
      specialization: {
        en: '',
        ar: '',
      },
      countryOfEducationId: 100110,
      countryOfEducation: {
        en: 'Antigua',
        ar: 'أنتيغوا',
      },
      institutionId: 118390,
      institution: {
        en: 'AMERICAN UNIVERSITY IN THE EMIRATES',
        ar: 'الجامعة الأمريكية في الإمارات',
      },
      graduationDate: '2025-08-07',
      gradingSystemId: 100570,
      gradingSystem: {
        en: 'Percentage',
        ar: 'النسبة المئوية',
      },
      score: '78',
      certificateDoc: {
        fileId: 'e1e0e28c-4b9e-413c-8bfe-17ae64834577',
        fileSSKey: 'e1e0e28c-4b9e-413c-8bfe-17ae64834577',
        fileName: 'face_2.png',
        size: 204392,
      },
      academicAchievements: '123',
      extracurricularInvolvement: '123',
      otherInstitute: '',
    };
  });
  it('should return null for already saved data', () => {
    const result = formatPayloadForEducation({ ...data, isSavedToDB: true });
    expect(result).toBeNull();
  });

  describe('when data not saved', () => {
    it('should return data,  with default payload', () => {
      const result = formatPayloadForEducation(data);
      expect(result).toMatchSnapshot();
    });
    it('should return data,  specializationId and otherInstitute is set', () => {
      const result = formatPayloadForEducation({ ...data, specializationId: 10, otherInstitute: 'Sample Institute' });
      expect(result).toMatchSnapshot();
    });
  });
});
