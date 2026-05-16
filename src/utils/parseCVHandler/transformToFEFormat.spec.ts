import { transformToFEFormat } from './transformToFEFormat';
import { generateTempCustomUUID } from 'utils/helpers/uuidGenerator';
// Mock the entire module
jest.mock('utils/helpers/uuidGenerator', () => ({
  generateTempCustomUUID: jest.fn(), // mock function
}));

const mockedGenerateTempCustomUUID = generateTempCustomUUID as jest.Mock;

mockedGenerateTempCustomUUID.mockReturnValue('mocked-uuid');
describe('transformToFEFormat', () => {
  let data: any;
  beforeEach(() => {
    data = {
      parsedData: {
        skills: [
          {
            id: 116076,
            en: 'Android (mobile operating systems)',
            ar: 'Android',
          },
          {
            id: 107639,
            en: 'JavaScript',
            ar: 'لغة برمجة جافا سكريبت',
          },
          {
            id: 115507,
            en: 'iOS',
            ar: 'iOS',
          },
          {
            id: 109204,
            en: 'SQL',
            ar: 'الإخماد',
          },
          {
            id: 114345,
            en: 'mobile device software frameworks',
            ar: 'أطر برمجيات الأجهزة المحمولة',
          },
          {
            id: 106024,
            en: 'Angular',
            ar: 'انغيلار',
          },
          {
            id: 112156,
            en: 'cloud monitoring and reporting',
            ar: 'مراقبة السحاب ورفع التقارير',
          },
        ],
        totalYearsOfExperience: {
          id: 0,
          en: '',
          ar: '',
        },
        jobExperience: [
          {
            jobTitleId: 103226,
            jobTitle: {
              en: 'chief technology officer',
              ar: 'الرئيس التنفيذي للتكنولوجيا',
            },
            otherJobTitle: '',
            levelOfSeniorityId: 101038,
            levelOfSeniority: {
              en: 'Senior Executive',
              ar: 'تنفيذي أول (رئيس مجلس إدارة، مدير تنفيذي)',
            },
            otherLevelOfSeniority: '',
            primaryJobRole: 'Engineering Manager',
            entitySectorId: 1406,
            entitySector: {
              en: 'Private company - Other Emirates',
              ar: 'شركة قطاع خاص - إمارات أخرى',
            },
            entityId: 0,
            entity: {
              en: '',
              ar: '',
            },
            workTypeId: 100732,
            workType: {
              en: 'Full time',
              ar: 'دوام كامل',
            },
            workModeId: 100722,
            workMode: {
              en: 'Hybrid',
              ar: 'مزيج من العمل عن بعد والعمل بالموقع',
            },
            entityCountryId: 100113,
            entityCountry: {
              en: 'United Kingdom',
              ar: 'المملكة المتحدة',
            },
            entityEmirateId: 0,
            entityEmirate: {
              en: '',
              ar: '',
            },
            entityIndustryId: 100966,
            entityIndustry: {
              en: 'Information, Communication & Transportation',
              ar: 'المعلومات والاتصالات والنقل',
            },
            startDate: '2015-09-01',
            endDate: '',
            reasonForLeaving: '',
            entityCityId: 0,
            entityCity: {
              en: '',
              ar: '',
            },
            otherEntity: 'Pocket App',
          },
          {
            jobTitleId: 101448,
            jobTitle: {
              en: 'technical director',
              ar: 'المدير الفني / المديرة الفنية',
            },
            otherJobTitle: '',
            levelOfSeniorityId: 101038,
            levelOfSeniority: {
              en: 'Senior Executive',
              ar: 'تنفيذي أول (رئيس مجلس إدارة، مدير تنفيذي)',
            },
            otherLevelOfSeniority: '',
            primaryJobRole: 'Technical Manager',
            entitySectorId: 1406,
            entitySector: {
              en: 'Private company - Other Emirates',
              ar: 'شركة قطاع خاص - إمارات أخرى',
            },
            entityId: 0,
            entity: {
              en: '',
              ar: '',
            },
            workTypeId: 100732,
            workType: {
              en: 'Full time',
              ar: 'دوام كامل',
            },
            workModeId: 100722,
            workMode: {
              en: 'Hybrid',
              ar: 'مزيج من العمل عن بعد والعمل بالموقع',
            },
            entityCountryId: 100207,
            entityCountry: {
              en: 'India',
              ar: 'الهند',
            },
            entityEmirateId: 0,
            entityEmirate: {
              en: '',
              ar: '',
            },
            entityIndustryId: 100966,
            entityIndustry: {
              en: 'Information, Communication & Transportation',
              ar: 'المعلومات والاتصالات والنقل',
            },
            startDate: '2012-05-01',
            endDate: '2015-08-01',
            reasonForLeaving: '',
            entityCityId: 0,
            entityCity: {
              en: '',
              ar: '',
            },
            otherEntity: 'Pocket App Ltd',
          },
          {
            jobTitleId: 103068,
            jobTitle: {
              en: 'software developer',
              ar: 'مطور برمجيات / مطورة برمجيات',
            },
            otherJobTitle: '',
            levelOfSeniorityId: 101035,
            levelOfSeniority: {
              en: 'Specialist',
              ar: 'أخصائي',
            },
            otherLevelOfSeniority: '',
            primaryJobRole: 'Senior Technical Developer',
            entitySectorId: 1406,
            entitySector: {
              en: 'Private company - Other Emirates',
              ar: 'شركة قطاع خاص - إمارات أخرى',
            },
            entityId: 0,
            entity: {
              en: '',
              ar: '',
            },
            workTypeId: 100732,
            workType: {
              en: 'Full time',
              ar: 'دوام كامل',
            },
            workModeId: 100720,
            workMode: {
              en: 'On-Site',
              ar: 'فى موقع العمل',
            },
            entityCountryId: 100207,
            entityCountry: {
              en: 'India',
              ar: 'الهند',
            },
            entityEmirateId: 0,
            entityEmirate: {
              en: '',
              ar: '',
            },
            entityIndustryId: 100966,
            entityIndustry: {
              en: 'Information, Communication & Transportation',
              ar: 'المعلومات والاتصالات والنقل',
            },
            startDate: '2011-11-01',
            endDate: '2012-05-01',
            reasonForLeaving: '',
            entityCityId: 0,
            entityCity: {
              en: '',
              ar: '',
            },
            otherEntity: 'Hurix Systems Pvt Ltd',
          },
          {
            jobTitleId: 102722,
            jobTitle: {
              en: 'web developer',
              ar: 'مطور ويب / مطورة ويب',
            },
            otherJobTitle: '',
            levelOfSeniorityId: 101035,
            levelOfSeniority: {
              en: 'Specialist',
              ar: 'أخصائي',
            },
            otherLevelOfSeniority: '',
            primaryJobRole: 'Technical Developer',
            entitySectorId: 1406,
            entitySector: {
              en: 'Private company - Other Emirates',
              ar: 'شركة قطاع خاص - إمارات أخرى',
            },
            entityId: 0,
            entity: {
              en: '',
              ar: '',
            },
            workTypeId: 100732,
            workType: {
              en: 'Full time',
              ar: 'دوام كامل',
            },
            workModeId: 100720,
            workMode: {
              en: 'On-Site',
              ar: 'فى موقع العمل',
            },
            entityCountryId: 100207,
            entityCountry: {
              en: 'India',
              ar: 'الهند',
            },
            entityEmirateId: 0,
            entityEmirate: {
              en: '',
              ar: '',
            },
            entityIndustryId: 100966,
            entityIndustry: {
              en: 'Information, Communication & Transportation',
              ar: 'المعلومات والاتصالات والنقل',
            },
            startDate: '2010-09-01',
            endDate: '2011-11-01',
            reasonForLeaving: '',
            entityCityId: 0,
            entityCity: {
              en: '',
              ar: '',
            },
            otherEntity: 'Quinnox Consultancy',
          },
        ],
        education: [
          {
            educationLevelId: 100787,
            educationLevel: {
              en: "Level 9: Master's Degree",
              ar: 'المستوى 9: درجة الماجستير',
            },
            fieldOfStudyId: 118262,
            fieldOfStudy: {
              en: 'Business & Economics',
              ar: 'الأعمال والإقتصاد',
            },
            specializationId: 0,
            specialization: {
              en: '',
              ar: '',
            },
            countryOfEducationId: 100113,
            countryOfEducation: {
              en: 'United Kingdom',
              ar: 'المملكة المتحدة',
            },
            institutionId: 0,
            institution: {
              en: '',
              ar: '',
            },
            graduationDate: '2017-01-01',
            gradingSystemId: 100573,
            gradingSystem: {
              en: 'Other',
              ar: 'اخرى',
            },
            score: '',
            academicAchievements: '',
            extracurricularInvolvement: '',
          },
          {
            educationLevelId: 100785,
            educationLevel: {
              en: "Level 7: Bachelor's Degree",
              ar: 'المستوى 7: درجة البكالوريوس',
            },
            fieldOfStudyId: 118264,
            fieldOfStudy: {
              en: 'Engineering',
              ar: 'الهندسة',
            },
            specializationId: 0,
            specialization: {
              en: '',
              ar: '',
            },
            countryOfEducationId: 100207,
            countryOfEducation: {
              en: 'India',
              ar: 'الهند',
            },
            institutionId: 0,
            institution: {
              en: '',
              ar: '',
            },
            graduationDate: '2010-01-01',
            gradingSystemId: 100573,
            gradingSystem: {
              en: 'Other',
              ar: 'اخرى',
            },
            score: '',
            academicAchievements: '',
            extracurricularInvolvement: '',
          },
        ],
        certificates: [],
        languages: [],
        personalInfo: {
          passportNumber: '',
          nationalityId: 0,
          firstName: {
            en: 'Sangam',
            ar: '',
          },
          lastName: {
            en: 'Pandey',
            ar: '',
          },
          fullName: {
            en: 'Sangam Pandey',
            ar: '',
          },
          yearsOfExperience: {
            id: 1313,
            en: '13',
            ar: '13',
          },
          latestJobTitle: {
            en: '',
            ar: '',
          },
          dateOfBirth: '1900-01-01',
          genderId: 0,
          gender: {
            id: 0,
            en: '',
            ar: '',
          },
          aboutMe:
            'Over 8+ years of experience in app development industry. Have been known for wearing multiple hats during my career growth ranging from a Head of Tech, Product Manager to Engineering manager. Have been heading a talented pool of developers based in India and UK. Managed projects for client Adidas, WHotel, Canon, EPSON, BAT, Argos, Samsung, Vita Coco, ABB, Phillips, Oracle, cab:app.',
        },
        residenceInfo: {
          countryId: 100113,
          country: {
            en: 'United Kingdom',
            ar: 'المملكة المتحدة',
          },
          emirateId: 0,
          emirate: {
            en: '',
            ar: '',
          },
          cityId: 0,
          city: {
            en: '',
            ar: '',
          },
          districtId: 0,
          district: {
            en: '',
            ar: '',
          },
          address: '',
        },
        contactInfo: {
          email: 'sangam.pandey@icloud.com',
          phone1: '+447466693053',
          phone2: '',
          linkedInUrl: '',
        },
      },
      isParsingCompleted: true,
      isValidCVParsingDoc: true,
      profileData: {
        contactInfo: {
          email: 'sandhya.venugopal@dge.gov.ae',
          phone1: '+971567755340',
          phone2: '',
          linkedInUrl: '',
        },
        additionalInfo: {
          maritalStatusId: 100002,
          maritalStatus: {
            en: 'Single',
            ar: 'أعزب',
          },
          numberOfDependents: '0',
          nationalServiceStatus: {
            statusId: 100670,
            status: {
              en: 'Completed',
              ar: 'مكتمل',
            },
            gradeId: 100673,
            grade: {
              en: 'First',
              ar: 'أول',
            },
            nationalServiceEvidenceDoc: {
              fileId: '3e969d53-4bb9-4954-8d14-b2e0c4090968',
              fileSSKey: '3e969d53-4bb9-4954-8d14-b2e0c4090968',
              fileName: '1584059430552__1_.pdf',
              size: 161829,
            },
          },
          nationalServiceNotApplicableReason: '',
          drivingLicenseTypeId: 100007,
          drivingLicenseType: {
            en: 'Light',
            ar: 'مركبة خفيفة',
          },
          isPOD: false,
          disabilityType: [],
          podCardNumber: '',
          isSsaEligibility: false,
          isStayUpdatedWithJobs: true,
          jobSearchDurationId: 100694,
          jobSearchDuration: {
            en: 'Less than 1 year',
            ar: 'أقل من عام',
          },
          preferredCommunicationChannels: [
            {
              communicationChannelId: 100738,
              channelName: {
                en: 'Directly via platform',
                ar: 'التواصل المباشر خلال المنصة',
              },
            },
            {
              communicationChannelId: 100739,
              channelName: {
                en: 'Text Message',
                ar: 'الرسالة النصية',
              },
            },
            {
              communicationChannelId: 100740,
              channelName: {
                en: 'Email',
                ar: 'البريد الإلكتروني',
              },
            },
            {
              communicationChannelId: 100741,
              channelName: {
                en: 'Call',
                ar: 'الإتصال الهاتفي',
              },
            },
          ],
        },
        jobPreference: {
          preferenceSSkey: '0af2c908-989f-43f3-aeda-a1b59e758e00',
          jobTitleId: '0',
          jobTitle: {
            en: '',
            ar: '',
          },
          isWillingToTravel: false,
          height: 0,
          weight: 0,
          availableStartDate: '2025-08-31',
          willingToLearnNewSkillId: 100691,
          isWillingToLearnNewSkills: {
            en: 'Yes, I am eager to learn new skills',
            ar: 'نعم، أنا حريص على تعلم مهارات جديدة',
          },
          cities: [
            {
              cityName: {
                en: 'Al Dhafra',
                ar: 'الظفرة',
              },
              cityId: 100285,
            },
            {
              cityName: {
                en: 'Al Dhar',
                ar: 'الظهر',
              },
              cityId: 100286,
            },
            {
              cityName: {
                en: 'Dubai',
                ar: 'دبي',
              },
              cityId: 100287,
            },
          ],
          industries: [
            {
              industryName: {
                en: 'Energy',
                ar: 'الطاقة',
              },
              industryId: 100965,
            },
            {
              industryName: {
                en: 'Information, Communication & Transportation',
                ar: 'المعلومات والاتصالات والنقل',
              },
              industryId: 100966,
            },
            {
              industryName: {
                en: 'Trade & Business Activities',
                ar: 'التجارة وأنشطة الأعمال',
              },
              industryId: 100964,
            },
          ],
          entitySectors: [
            {
              sectorName: {
                en: 'Governmental - Federal',
                ar: 'حكومي - اتحادي',
              },
              sectorId: 1402,
            },
          ],
          preferedShifts: [
            {
              preferedShiftName: {
                en: 'I am open to all shifts',
                ar: 'أنا متقبل لجميع فترات العمل',
              },
              preferedShiftId: 100663,
            },
          ],
          workModes: [
            {
              workModeName: {
                en: 'On-Site',
                ar: 'فى موقع العمل',
              },
              workModeId: 100720,
            },
          ],
          workTypes: [
            {
              workTypeName: {
                en: 'Training Program',
                ar: 'برنامج تدريبي ',
              },
              workTypeId: 100730,
            },
            {
              workTypeName: {
                en: 'Full time',
                ar: 'دوام كامل',
              },
              workTypeId: 100732,
            },
          ],
          otherJobTitles: [],
          isMilitaryRelatedJobs: false,
        },
        cv: {
          fileId: 'b45e42ff-4950-4871-bed6-7b16930032b8',
          fileSSKey: 'b45e42ff-4950-4871-bed6-7b16930032b8',
          fileName: '1584059430552__3_.pdf',
          size: 161829,
        },
        personalInfo: {
          emiratesId: '784199789395571',
          familyBookId: '1234',
          firstName: {
            en: 'Ahmed',
            ar: 'احمد',
          },
          lastName: {
            en: '',
            ar: '',
          },
          fullName: {
            en: 'Ahmed Majid',
            ar: 'احمد  ',
          },
          yearsOfExperience: {
            id: 1315,
            en: '15',
            ar: '15',
          },
          latestJobTitle: {
            en: 'software developer',
            ar: 'مطور برمجيات / مطورة برمجيات',
          },
          profileBuilderStatus: {
            personalStep: true,
            contactInfoStep: true,
            residenceInfoStep: true,
            educationStep: true,
            jobPreferenceStep: true,
            experienceStep: true,
            certificationStep: true,
            additionalInfoStep: true,
            languageInfoStep: true,
            recentJobTitle: true,
            skillsStep: true,
          },
          profileCompletionPercent: 100,
          dateOfBirth: '1984-11-01',
          personalPhoto: {
            fileId: '60bfb53c-0efb-4768-88d3-2d84af76ac50',
            fileSSKey: '60bfb53c-0efb-4768-88d3-2d84af76ac50',
            fileName: '35_x_40.jpg',
            size: 129921,
          },
          genderId: 100000,
          gender: {
            en: 'Male',
            ar: 'ذكر',
          },
          aboutMe:
            'Over 8+ years of experience in app development industry. Have been known for wearing multiple hats during my career growth ranging from a Head of Tech, Product Manager to Engineering manager. Have been heading a talented pool of developers based in India and UK. Managed projects for client Adidas, WHotel, Canon, EPSON, BAT, Argos, Samsung, Vita Coco, ABB, Phillips, Oracle, cab:app.',
        },
        residenceInfo: {
          countryId: 100158,
          country: {
            en: 'United Arab Emirates',
            ar: 'الإمارات العربية المتحدة',
          },
          emirateId: 100278,
          emirate: {
            en: 'Abu Dhabi Emirate',
            ar: 'إمارة أبوظبي',
          },
          cityId: 100325,
          city: {
            en: 'Abu Dhabi',
            ar: 'أبو ظبي',
          },
          districtId: 100370,
          district: {
            en: 'Industrial City',
            ar: 'المدينة الصناعية',
          },
          address: '',
        },
      },
    };
  });
  it('should return not update data if id not found', () => {
    const result = transformToFEFormat(data);
    expect(result).toMatchSnapshot();
  });
  it('when api contract get corrupdated', () => {
    delete data.parsedData.jobExperience;
    delete data.parsedData.education;
    delete data.parsedData.certificates;
    delete data.parsedData.jobExperience;
    delete data.profileData.contactInfo;
    const result = transformToFEFormat(data);
    expect(result).toMatchSnapshot();
  });
});
