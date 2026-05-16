import { PersonalInfoSectionType } from 'types/profile/personalInfo';
import formatPayloadDataForBasicInfo from './formatPayloadDataForBasicInfo';
describe('formatPayloadDataForBasicInfo', () => {
  let sectionData: PersonalInfoSectionType;
  beforeEach(() => {
    sectionData = {
      isSavedToDB: true,
      emiratesId: '784198534567893',
      familyBookId: '',
      firstName: {
        en: 'Peter',
        ar: 'بيتر',
      },
      lastName: {
        en: '',
        ar: '',
      },
      fullName: {
        en: 'Peter Coleman',
        ar: 'بيتر كولمان',
      },
      yearsOfExperience: {
        id: 0,
        en: '',
        ar: '',
      },
      latestJobTitle: {
        en: '',
        ar: '',
      },
      profileBuilderStatus: {
        personalStep: false,
        contactInfoStep: false,
        residenceInfoStep: false,
        educationStep: false,
        jobPreferenceStep: false,
        experienceStep: false,
        certificationStep: false,
        additionalInfoStep: false,
        languageInfoStep: false,
        recentJobTitle: false,
        skillsStep: false,
      },
      profileCompletionPercent: 0,
      dateOfBirth: '2001-01-12',
      personalPhoto: {
        fileId: '',
        fileSSKey: '',
        fileName: '',
        size: 0,
      },
      genderId: 100000,
      gender: {
        en: 'Male',
        ar: 'ذكر',
      },
      aboutMe:
        'Over 8+ years of experience in app development industry. Have been known for wearing multiple hats during my career growth ranging from a Head of Tech, Product Manager to Engineering manager. Have been heading a talented pool of developers based in India and UK. Managed projects for client Adidas, WHotel, Canon, EPSON, BAT, Argos, Samsung, Vita Coco, ABB, Phillips, Oracle, cab:app.',
    };
  });
  it('should format personalPhoto when it is an object', () => {
    expect(formatPayloadDataForBasicInfo(sectionData, { aboutMe: 'This is dummy about me' })).toMatchSnapshot();
  });
  it('should format paylaod data when personalPhoto is falsy value', () => {
    expect(
      formatPayloadDataForBasicInfo(sectionData, {
        personalPhoto: {
          fileId: '',
          fileSSKey: '',
          fileName: '',
          size: 0,
        },
      }),
    ).toMatchSnapshot();
  });
});
