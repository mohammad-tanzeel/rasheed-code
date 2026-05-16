import { CVParsingIODataFormatType } from 'types/cvParsing';
import { fetchHandler } from './fetchHandler';

describe('fetchHandler', () => {
  let data: CVParsingIODataFormatType;
  beforeEach(() => {
    data = {
      parsedData: {
        skills: {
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
          isSavedToDB: false,
        },
        jobExperience: {
          items: {
            'temp-123': {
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
              seniorityLevelId: 101038,
              experienceSSKey: 'temp-123',
              isSavedToDB: false,
            },
            'temp-456': {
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
              startDate: '2012-05-01',
              endDate: '2015-08-01',
              reasonForLeaving: '',
              entityCityId: 0,
              entityCity: {
                en: '',
                ar: '',
              },
              otherEntity: 'Pocket App Ltd',
              seniorityLevelId: 101038,
              experienceSSKey: 'temp-456',
              isSavedToDB: false,
            },
            'temp-ae147edc-4b35-4fbc-8ca4-e1e6167a5257': {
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
              seniorityLevelId: 101035,
              experienceSSKey: 'temp-ae147edc-4b35-4fbc-8ca4-e1e6167a5257',
              isSavedToDB: false,
            },
            'temp-16f41a98-f4c8-4ef0-a22f-7854250558c6': {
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
              seniorityLevelId: 101035,
              experienceSSKey: 'temp-16f41a98-f4c8-4ef0-a22f-7854250558c6',
              isSavedToDB: false,
            },
          },
          totalYearsOfExperience: {
            id: 0,
            en: '',
            ar: '',
          },
          cv: {
            fileId: 'fc2ff18e-fce2-42ac-8010-893bf8612b4e',
            fileSSKey: 'fc2ff18e-fce2-42ac-8010-893bf8612b4e',
            fileName: '1584059430552__3_.pdf',
            size: 161829,
          },
          isSavedToDB: false,
        },
        education: {
          items: {
            'temp-f7ed0cea-a8b4-4df4-85b2-5d25429cd55a': {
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
              educationSSKey: 'temp-f7ed0cea-a8b4-4df4-85b2-5d25429cd55a',
              educationSSkey: 'temp-f7ed0cea-a8b4-4df4-85b2-5d25429cd55a',
              certificateDoc: null,
              isSavedToDB: false,
            },
            'temp-cdf94046-d72f-42c5-99f5-a5e9dc5b5d63': {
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
              educationSSKey: 'temp-cdf94046-d72f-42c5-99f5-a5e9dc5b5d63',
              educationSSkey: 'temp-cdf94046-d72f-42c5-99f5-a5e9dc5b5d63',
              certificateDoc: null,
              isSavedToDB: false,
            },
          },
          isFullTimeStudent: false,
          isFulltimeStudentUpdated: true,
          isSavedToDB: false,
        },
        certificate: {
          hasCertificate: false,
          isSavedToDB: false,
          items: {},
        },
        language: {
          items: {},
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
          isSavedToDB: false,
        },
        contactInfo: {
          email: 'sandhya.venugopal@dge.gov.ae',
          phone1: '+971567755340',
          phone2: '',
          linkedInUrl: '',
          isSavedToDB: false,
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
          isSavedToDB: false,
        },
        jobPreference: {
          jobTitleId: 0,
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
          isSavedToDB: false,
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
          isSavedToDB: false,
        },
      },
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
  it('should return data from IO Memory for single records', () => {
    const result = fetchHandler(data, 'fetchPersonalInfo');
    expect(result).toMatchSnapshot();
  });
  it('should return data from IO Memory for single records with isModifiedFlag', () => {
    const result = fetchHandler(
      {
        ...data,
        parsedData: {
          ...data.parsedData,
          contactInfo: data.parsedData.contactInfo
            ? { ...data.parsedData.contactInfo, phone2: '+971525676543' }
            : undefined,
        },
      },
      'fetchContactInfo',
    );
    expect(result).toMatchSnapshot();
  });
  it('should return data from IO Memory for multiple records', () => {
    const result = fetchHandler(data, 'fetchLanguages');
    expect(result).toMatchSnapshot();
  });
  it('should return null, if configures to incorrect route', () => {
    const result = fetchHandler(data, 'fetchDiscoverJobs');
    expect(result).toBe(null);
  });
});
