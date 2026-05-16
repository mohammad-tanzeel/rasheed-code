const { getProjectName, capitalize, getApiBaseUrl } = require('../utils');
const path = require('path');
const fs = require('fs');

const projectName = getProjectName();
const upperCaseProjectName = projectName.toUpperCase();
const capitalizedProjectName = capitalize(projectName);
const apiBaseUrl = getApiBaseUrl();
const packageJsonPath = path.join(__dirname, '../../../package.json');
const pack = JSON.parse(fs.readFileSync(packageJsonPath).toString());

function getSwaggerTemplate() {
  return {
    openapi: '3.0.0',
    info: {
      title: `${projectName.toUpperCase()} Service`,
      description: `This service is responsible for interfacing with the ${upperCaseProjectName}. It provides a standard REST API interface for the application layer and ensures that all API interactions follow the standard regulations and approaches.`,
      version: '1.0.0',
      'x-generatorVersion': pack.version,
      'x-generatedAt': Date.now(),
    },
    externalDocs: {
      description: 'API documentation reference',
      url: `https://confluence.tamm.abudhabi/confluence/display/MJ/${upperCaseProjectName}+-+SERVICE`,
    },
    host: 'localhost:3000',
    basePath: `/gateway/TammJourney${capitalizedProjectName}/1.0/`,
    schemes: ['https'],
    servers: [
      {
        url: `${apiBaseUrl}/gateway/TammJourney${capitalizedProjectName}/1.0`,
        description: 'Staging server',
      },
    ],
    components: {
      parameters: {
        GatewayAPIKey: {
          in: 'header',
          name: 'x-Gateway-APIKey',
          required: true,
          schema: { type: 'string' },
          description: 'API key for Gateway access',
        },
        ThirdPartyToken: {
          in: 'header',
          name: 'Auth-Third-Party-Token',
          required: true,
          schema: { type: 'string' },
          description: 'Third-party auth token',
        },
        Authorization: {
          in: 'header',
          name: 'Authorization',
          required: true,
          schema: { type: 'string' },
          description: 'Bearer token',
        },
      },
      schemas: {
        "File": {
          "type": "object",
          "properties": {
            "fileId": {
              "type": "string",
              "example": "uuid-of-file"
            },
            "fileName": {
              "type": "string",
              "example": "certificate.pdf"
            },
            "mimeType": {
              "type": "string",
              "example": "application/pdf"
            },
            "size": {
              "type": "integer",
              "example": 204800
            }
          }
        },
        UploadRequest: {
          "type": "object",
          "required": ["documentType", "fileName", "fileId"],
          "properties": {
            "documentType": {
              "type": "string",
              "enum": [
                "certificate",
                "cv",
                "general",
                "user-image",
                "national-service-evidence-doc",
                "authorization-letter"
              ],
              "example": "cv"
            },
            "fileName": {
              "type": "string",
              "example": "resume.docx"
            },
            "fileId": {
              "type": "string",
              "example": "abc123"
            }
          }
        },
        CreateNomination: {
          "type": "object",
          "properties": {
            "jobSSKey": {
              "type": "string",
              "description": "Unique identifier for the job"
            }
          },
          "required": ["jobSSKey"]
        },
        "UpdateOfferStatusRequest": {
          "type": "object",
          "required": ["jobOfferSSKey", "isAccepted"],
          "properties": {
            "jobOfferSSKey": {
              "type": "string",
              "example": "offer-123"
            },
            "isAccepted": {
              "type": "boolean",
              "example": false
            },
            "rejectionReasonId": {
              "type": "number",
              "example": 101
            },
            "rejectionResonDetail": {
              "type": "string",
              "example": "Not interested in the role"
            }
          },
          "allOf": [
            {
              "if": {
                "properties": {
                  "isAccepted": { "const": false }
                },
                "required": ["isAccepted"]
              },
              "then": {
                "required": ["rejectionReasonId"]
              }
            },
            {
              "if": {
                "required": ["rejectionReasonId"]
              },
              "then": {
                "properties": {
                  "rejectionResonDetail": { "type": "string" }
                }
              },
              "else": {
                "not": {
                  "required": ["rejectionResonDetail"]
                }
              }
            }
          ]
        },
        "GetOffersRequest": {
          "type": "object",
          "required": ["jobSSKey"],
          "properties": {
            "page": {
              "type": "number",
              "default": 1,
              "example": 1
            },
            "jobSSKey": {
              "type": "string",
              "example": "abc123"
            }
          }
        },
        "GetJobsRequest": {
          "type": "object",
          "properties": {
            "page": {
              "type": "number",
              "default": 1,
              "example": 1
            },
            "pageSize": {
              "type": "number",
              "default": 10,
              "example": 10
            },
            "sortBy": {
              "type": "string",
              "enum": ["Newly", "TopMatching"],
              "default": "TopMatching",
              "example": "TopMatching"
            },
            "sortType": {
              "type": "string",
              "enum": ["asc", "desc"],
              "default": "desc",
              "example": "desc"
            },
            "filters": {
              "type": "object",
              "properties": {
                "searchKeyword": {
                  "type": "string",
                  "example": "developer"
                },
                "jobTitle": {
                  "type": "string",
                  "example": "Backend Developer"
                },
                "vacancyTypeIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [1, 2]
                },
                "entitySectorIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [3]
                },
                "entityIndustryIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [7, 8]
                },
                "emiratesIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [2, 5]
                },
                "jobCitiesIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [4, 6]
                },
                "careerLevelIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [1]
                },
                "jobTypeIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [1, 3]
                },
                "trainingTypeIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [2]
                },
                "salaryRange": {
                  "type": "number",
                  "example": 10000
                },
                "minMatchingScore": {
                  "type": "integer",
                  "minimum": 0,
                  "maximum": 100,
                  "example": 70
                },
                "showOnlyNominated": {
                  "type": "boolean",
                  "default": false,
                  "example": false
                },
                "showOnlyWishlist": {
                  "type": "boolean",
                  "default": false,
                  "example": false
                }
              }
            }
          }
        },
        "DiscoverJobsRequest": {
          "type": "object",
          "properties": {
            "page": {
              "type": "number",
              "default": 1,
              "example": 1
            },
            "pageSize": {
              "type": "number",
              "default": 10,
              "example": 10
            },
            "sortBy": {
              "type": "string",
              "enum": ["Newly"],
              "default": "Newly",
              "example": "Newly"
            },
            "sortType": {
              "type": "string",
              "enum": ["asc", "desc"],
              "default": "desc",
              "example": "desc"
            },
            "filters": {
              "type": "object",
              "properties": {
                "searchKeyword": {
                  "type": "string",
                  "example": "engineer"
                },
                "jobTitle": {
                  "type": "string",
                  "example": "Software Engineer"
                },
                "vacancyTypeIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [1, 2]
                },
                "entitySectorIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [3, 5]
                },
                "entityIndustryIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [6, 8]
                },
                "emiratesIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [1, 4]
                },
                "jobCitiesIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [2, 3]
                },
                "careerLevelIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [1, 2]
                },
                "jobTypeIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [1, 3]
                },
                "trainingTypeIds": {
                  "type": "array",
                  "items": { "type": "number" },
                  "example": [5]
                },
                "salaryRange": {
                  "type": "number",
                  "example": 15000
                },
                "minMatchingScore": {
                  "type": "integer",
                  "minimum": 0,
                  "maximum": 100,
                  "example": 85
                },
                "showOnlyNominated": {
                  "type": "boolean",
                  "default": false,
                  "example": false
                },
                "showOnlyWishlist": {
                  "type": "boolean",
                  "default": false,
                  "example": false
                }
              }
            }
          }
        },
        "UpdateContactInfo": {
          "type": "object",
          "properties": {
            "phone2": {
              "type": "string",
              "nullable": true,
              "example": ""
            },
            "linkedInUrl": {
              "type": "string",
              "nullable": true,
              "pattern": "^https://(www\\.)?linkedin\\.com/in/[A-z0-9_-]+/?$",
              "example": "https://www.linkedin.com/in/example-profile"
            }
          }
        },
        "UpdateHasCertificateStatus": {
          "type": "object",
          "required": ["hasCertificate"],
          "properties": {
            "hasCertificate": {
              "type": "boolean",
              "example": true
            }
          }
        },
        "DeleteCertificate": {
          "type": "object",
          "required": ["certificateSSKey"],
          "properties": {
            "certificateSSKey": {
              "type": "string",
              "example": "cert-12345-sskey"
            }
          }
        },
        "UpdateCertificate": {
          "type": "object",
          "required": [
            "certificationTitleID",
            "certificationTypeID",
            "completionDate",
            "doesThisCertificateExpire",
            "instituteID",
            "countryID",
            "certificationCopyDocumentSSKey"
          ],
          "properties": {
            "certificateSSKey": {
              "type": "string",
              "example": "abc123-sskey"
            },
            "certificationTitleID": {
              "type": "number",
              "example": 101
            },
            "otherCertificationTitle": {
              "type": "string",
              "example": "Cloud Computing Specialist"
            },
            "certificationTypeID": {
              "type": "number",
              "example": 2
            },
            "completionDate": {
              "type": "string",
              "format": "date",
              "example": "2024-12-01"
            },
            "doesThisCertificateExpire": {
              "type": "boolean",
              "example": true
            },
            "expiryDate": {
              "type": "string",
              "format": "date",
              "example": "2026-12-01"
            },
            "certificateScore": {
              "type": "string",
              "example": "A+"
            },
            "instituteID": {
              "type": "number",
              "example": 3
            },
            "otherInstitute": {
              "type": "string",
              "example": "MIT"
            },
            "countryID": {
              "type": "number",
              "example": 231
            },
            "certificationCopyDocumentSSKey": {
              "type": "string",
              "example": "doc-4567-sskey"
            }
          }
        },
        "UpdateAdditionalInformation": {
          "type": "object",
          "required": [
            "maritalStatusID",
            "numberOfDependents",
            "nationalServiceStatusID",
            "drivingLicenseTypeID",
            "isEligibleForSSA",
            "jobSearchDurationID",
            "isStayUpdatedWithJobs",
            "preferredComChannelIds",
            "isInterestedInJobs"
          ],
          "properties": {
            "maritalStatusID": {
              "type": "number",
              "example": 1
            },
            "numberOfDependents": {
              "type": "number",
              "example": 2
            },
            "nationalServiceStatusID": {
              "type": "number",
              "example": 3
            },
            "militaryServiceGradeID": {
              "type": "number",
              "example": 2
            },
            "nationalServiceEvidenceDocSSKey": {
              "type": "string",
              "example": "abc123-sskey"
            },
            "drivingLicenseTypeID": {
              "type": "number",
              "example": 4
            },
            "isPOD": {
              "type": "boolean",
              "example": true
            },
            "podCardNumber": {
              "type": "string",
              "example": "POD-56789"
            },
            "isEligibleForSSA": {
              "type": "boolean",
              "example": true
            },
            "jobSearchDurationID": {
              "type": "number",
              "example": 5
            },
            "isStayUpdatedWithJobs": {
              "type": "boolean",
              "example": false
            },
            "disabilityTypeIds": {
              "type": "array",
              "items": {
                "type": "number"
              },
              "example": [1, 2]
            },
            "preferredComChannelIds": {
              "type": "array",
              "items": {
                "type": "number"
              },
              "example": [1, 3]
            },
            "isInterestedInJobs": {
              "type": "boolean",
              "example": true
            },
            "notApplicableReason": {
              "type": "string",
              "example": "Not applicable due to personal reasons"
            }
          }
        },
        "UpdateEducationInfo": {
          "type": "object",
          "required": ["educationLevelId"],
          "properties": {
            "educationSSKey": {
              "type": "string",
              "description": "Optional internal key"
            },
            "educationLevelId": {
              "type": "integer",
              "example": 100788,
              "description": "Required. Must not be 0."
            },
            "fieldOfStudy": {
              "type": "integer",
              "example": 118261,
              "description": "Required unless educationLevelId is 100788 (Illiterate)"
            },
            "specialization": {
              "type": "integer",
              "example": 12345,
              "description": "Optional specialization ID"
            },
            "countryOfEducation": {
              "type": "integer",
              "example": 100110,
              "description": "Required unless educationLevelId is 100788"
            },
            "institution": {
              "type": "integer",
              "example": 118240,
              "description": "Required unless educationLevelId is 100788"
            },
            "graduationDate": {
              "type": "string",
              "format": "date",
              "example": "2025-05-15",
              "description": "Required unless educationLevelId is 100788"
            },
            "gradingSystem": {
              "type": "integer",
              "example": 100570,
              "description": "Required unless educationLevelId is 100788"
            },
            "score": {
              "type": "string",
              "example": "3.8",
              "description": "Required unless educationLevelId is 100788"
            },
            "certificationCopySSKey": {
              "description": "Required unless educationLevelId is 100788. Can be a string or file object.",
              "oneOf": [
                {
                  "type": "string",
                  "example": "file-uuid-key"
                },
                {
                  "$ref": "#/components/schemas/File"
                }
              ]
            },
            "scholarshipDetails": {
              "type": "string",
              "example": "",
              "description": "Optional. Can be empty string."
            },
            "extracurricularDetails": {
              "type": "string",
              "example": "",
              "description": "Optional. Can be empty string."
            },
            "otherInstitute": {
              "type": "string",
              "example": "Other Institute Name",
              "description": "Optional"
            }
          },
          "description": "When educationLevelId is 100788 (Illiterate), only educationLevelId should be provided. All other fields will cause validation errors if present."
        }

      },
      "DeleteEducationInfo": {
        "type": "object",
        "required": ["educationSSKey"],
        "properties": {
          "educationSSKey": {
            "type": "string",
            "example": "edu-sskey-123"
          }
        }
      },
      "UpdateJobExperience": {
        "type": "object",
        "description": "Either `hasExperience` or `jobExperience` must be provided (mutually exclusive).",
        "oneOf": [
          { "required": ["hasExperience"] },
          { "required": ["jobExperience"] }
        ],
        "properties": {
          "hasExperience": {
            "type": "boolean"
          },
          "jobExperience": {
            "type": "object",
            "description": "Must include either `jobTitleId` or `otherJobTitle` (mutually exclusive).",
            "oneOf": [
              { "required": ["jobTitleId"] },
              { "required": ["otherJobTitle"] }
            ],
            "required": [
              "seniorityLevelId",
              "primaryJobRole",
              "entityIndustryId",
              "entitySectorId",
              "workTypeId",
              "workModeId",
              "entityCountryId",
              "startDate"
            ],
            "properties": {
              "experienceSSkey": {
                "type": "string"
              },
              "jobTitleId": {
                "type": "integer"
              },
              "otherJobTitle": {
                "type": "string"
              },
              "seniorityLevelId": {
                "type": "integer",
                "description": "msgRequired"
              },
              "otherSeniorityLevel": {
                "type": "string"
              },
              "primaryJobRole": {
                "type": "string",
                "description": "msgRequired, msgNotAllowedEmpty"
              },
              "entityIndustryId": {
                "type": "integer",
                "description": "msgRequired"
              },
              "entitySectorId": {
                "type": "integer",
                "description": "msgRequired"
              },
              "entityId": {
                "type": "integer"
              },
              "otherEntity": {
                "type": "string"
              },
              "workTypeId": {
                "type": "integer",
                "description": "msgRequired"
              },
              "workModeId": {
                "type": "integer",
                "description": "msgRequired"
              },
              "entityCountryId": {
                "type": "integer",
                "description": "msgRequired"
              },
              "entityLocationEmirateId": {
                "type": "integer"
              },
              "entityLocationCityId": {
                "type": "integer"
              },
              "startDate": {
                "type": "string",
                "format": "date",
                "description": "Format: YYYY-MM-DD, msgRequired"
              },
              "endDate": {
                "type": "string",
                "format": "date"
              },
              "reasonforLeaving": {
                "type": "string"
              }
            }
          }
        }
      },
      "DeleteJobExperience": {
        "type": "object",
        "required": ["experienceSSKey"],
        "properties": {
          "experienceSSKey": {
            "type": "string",
            "example": "exp-sskey-456"
          }
        }
      },
      "UpdateJobPreference": {
        "type": "object",
        "required": [
          "isWillingtoTravel",
          "isMilitaryRelatedJob",
          "willingToLearnNewSkillsId"
        ],
        "properties": {
          "jobTitleId": {
            "type": "number",
            "nullable": true,
            "example": 10
          },
          "otherJobTitles": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "nullable": true,
            "example": ["Custom Job Title"]
          },
          "entitySectorIds": {
            "type": "array",
            "items": {
              "type": "number"
            },
            "nullable": true,
            "example": [1, 2, 3]
          },
          "isWillingtoTravel": {
            "type": "boolean",
            "example": true
          },
          "isMilitaryRelatedJob": {
            "type": "boolean",
            "example": false
          },
          "weight": {
            "type": "number",
            "nullable": true,
            "example": 70
          },
          "height": {
            "type": "number",
            "nullable": true,
            "example": 175
          },
          "willingToLearnNewSkillsId": {
            "type": "number",
            "example": 5
          },
          "availableStartDate": {
            "type": "string",
            "nullable": true,
            "example": "2024-08-01"
          },
          "cityIds": {
            "type": "array",
            "items": {
              "type": "number"
            },
            "nullable": true,
            "example": [10, 20]
          },
          "industryIds": {
            "type": "array",
            "items": {
              "type": "number"
            },
            "nullable": true,
            "example": [100, 200]
          },
          "shiftIds": {
            "type": "array",
            "items": {
              "type": "number"
            },
            "nullable": true,
            "example": [1, 2]
          },
          "workModeIds": {
            "type": "array",
            "items": {
              "type": "number"
            },
            "nullable": true,
            "example": [2, 3]
          },
          "workTypeIds": {
            "type": "array",
            "items": {
              "type": "number"
            },
            "nullable": true,
            "example": [1, 3]
          }
        }
      },
      "UpdateLanguage": {
        "type": "object",
        "required": [
          "languageId",
          "levelId"
        ],
        "properties": {
          "languageId": {
            "type": "number",
            "example": 1
          },
          "levelId": {
            "type": "number",
            "example": 2
          },
          "hasCertificate": {
            "type": "boolean",
            "nullable": true,
            "example": true
          },
          "tempLanguageSSKey": {
            "type": "string",
            "nullable": true,
            "example": "lang-sskey-789"
          }
        }
      },
      "DeleteLanguage": {
        "type": "object",
        "required": ["id"],
        "properties": {
          "id": {
            "type": "string",
            "example": "language-sskey-123"
          }
        }
      },
      "UpdatePersonalInfo": {
        "type": "object",
        "properties": {
          "aboutMe": {
            "type": "string",
            "example": "Passionate about tech and innovation."
          },
          "familyBookId": {
            "type": "string",
            "example": "FB123456"
          },
          "personalPhoto": {
            "oneOf": [
              {
                "type": "string",
                "minLength": 1,
                "example": "fileKey_or_url.jpg"
              },
              {
                "$ref": "#/components/schemas/File"
              }
            ]
          }
        },
        "required": []
      },
      "UpdateResidenceInfo": {
        "type": "object",
        "required": ["countryId"],
        "properties": {
          "countryId": {
            "type": "integer",
            "minimum": 1,
            "example": 1
          },
          "emirateId": {
            "type": "integer",
            "minimum": 1,
            "nullable": true,
            "example": 2
          },
          "cityId": {
            "type": "integer",
            "minimum": 1,
            "nullable": true,
            "example": 3
          },
          "districtId": {
            "type": "integer",
            "minimum": 1,
            "nullable": true,
            "example": 4
          },
          "address": {
            "type": "string",
            "example": "123 Main Street"
          }
        }
      },

      "UpdateSkills": {
        "type": "object",
        "properties": {
          "skillIds": {
            "type": "array",
            "items": {
              "type": "integer"
            },
            "minItems": 1
          },
          "skills": {
            "type": "array",
            "items": {
              "type": "object",
              "required": ["id", "en", "ar"],
              "properties": {
                "id": {
                  "type": "integer",
                  "example": 101
                },
                "en": {
                  "type": "string",
                  "example": "JavaScript"
                },
                "ar": {
                  "type": "string",
                  "example": "جافاسكريبت"
                }
              }
            },
            "minItems": 1
          }
        }
      },

      "UpdateFullTimeStudentStatus": {
        "type": "object",
        "required": ["isFullTimeStudent"],
        "properties": {
          "isFullTimeStudent": {
            "type": "boolean",
            "example": true
          }
        }
      },

      "UpdateJobExperienceOverview": {
        "type": "object",
        "required": ["cvSSKey"],
        "properties": {
          "cvSSKey": {
            "type": "string",
            "example": "cv-sskey-123"
          },
          "isCVDataExtractionRequired": {
            "type": "boolean",
            "example": false
          }
        }
      },

      "UpdateHasCertificateStatus": {
        "type": "object",
        "required": ["hasCertificate"],
        "properties": {
          "hasCertificate": {
            "type": "boolean",
            "example": true
          }
        }
      }

    },
  }
}
module.exports = {
  getSwaggerTemplate
};