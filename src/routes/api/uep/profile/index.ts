import express from 'express';
import validate from '../../../../middlewares/validator';
import ProfileController from '../../../../controllers/uep/profile';
import ProfileSchema from '../../../../middlewares/schemas/profile';
import cacheParseCVMiddleware from 'middlewares/parseCVCached';

const router = express.Router();

/**
 * @swagger
 * /v1/fetchAdditionalInformation:
 *   get:
 *     summary: Retrieve additional profile information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Successfully retrieved additional information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 additionalInfo:
 *                   type: string
 *                   example: "Additional profile details here"
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchAdditionalInformation', cacheParseCVMiddleware, ProfileController.getAdditionalInformation);
/**
 * @swagger
 * /v1/saveAdditionalInformation:
 *   put:
 *     summary: Save or update additional profile information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *            - $ref: '#/components/schemas/UpdateAdditionalInformation'
 *     responses:
 *       200:
 *         description: Additional information updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Additional information saved successfully"
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.put(
  '/v1/saveAdditionalInformation',
  validate(ProfileSchema.updateAdditionalInformation),
  cacheParseCVMiddleware,
  ProfileController.updateAdditionalInformation,
);

// Certificate Routes
/**
 * @swagger
 * /v1/fetchCertificates:
 *   get:
 *     summary: Retrieve profile certificates
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Successfully retrieved certificates
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 certificates:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       name:
 *                         type: string
 *                         example: "Certificate Name"
 *                       issuedBy:
 *                         type: string
 *                         example: "Issuer Name"
 *                       issueDate:
 *                         type: string
 *                         format: date
 *                         example: "2022-01-15"
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchCertificates', cacheParseCVMiddleware, ProfileController.getCertificates);
/**
 * @swagger
 * /v1/saveCertificate:
 *   put:
 *     summary: Create or update a certificate
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateCertificate'
 *     responses:
 *       200:
 *         description: Certificate saved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Certificate saved successfully"
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Server error
 */
router.put(
  '/v1/saveCertificate',
  validate(ProfileSchema.updateCertificate),
  cacheParseCVMiddleware,
  ProfileController.updateCertificate,
);
/**
 * @swagger
 * /v1/deleteCertificate/{ssKey}:
 *   delete:
 *     summary: Delete a certificate by its SSKey
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *       - name: ssKey
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: The certificate SSKey to delete
 *     responses:
 *       200:
 *         description: Certificate deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Certificate deleted successfully"
 *       400:
 *         description: Invalid id supplied
 *       404:
 *         description: Certificate not found
 *       500:
 *         description: Server error
 */
router.delete(
  '/v1/deleteCertificate/:ssKey',
  validate(ProfileSchema.deleteCertificate),
  cacheParseCVMiddleware,
  ProfileController.deleteCertificate,
);
/**
 * @swagger
 * /v1/saveHasCertificate:
 *   put:
 *     summary: Update user's certificate possession status
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateHasCertificateStatus'
 *     responses:
 *       200:
 *         description: Certificate status updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Certificate status saved"
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.put(
  '/v1/saveHasCertificate',
  validate(ProfileSchema.updateHasCertificateStatus),
  cacheParseCVMiddleware,
  ProfileController.updateHasCertificateStatus,
);

// Contact Info Routes
/**
 * @swagger
 * /v1/fetchContactInfo:
 *   get:
 *     summary: Retrieve profile contact information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Successfully retrieved contact information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 contactInfo:
 *                   type: object
 *                   properties:
 *                     email:
 *                       type: string
 *                       format: email
 *                       example: "user@example.com"
 *                     phone:
 *                       type: string
 *                       example: "+1234567890"
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchContactInfo', cacheParseCVMiddleware, ProfileController.getContactInfo);
/**
 * @swagger
 * /v1/saveContactInfo:
 *   put:
 *     summary: Update contact information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateContactInfo'
 *     responses:
 *       200:
 *         description: Contact information updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Contact information updated"
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.put(
  '/v1/saveContactInfo',
  validate(ProfileSchema.updateContactInfo),
  cacheParseCVMiddleware,
  ProfileController.updateContactInfo,
);

// Education Info Routes
/**
 * @swagger
 * /v1/fetchEducationInfo:
 *   get:
 *     summary: Retrieve profile education information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Successfully retrieved education information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 education:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       institution:
 *                         type: string
 *                         example: "University Name"
 *                       graduationYear:
 *                         type: integer
 *                         example: 2020
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchEducationInfo', cacheParseCVMiddleware, ProfileController.getEducationInfo);
/**
 * @swagger
 * /v1/saveEducationInfo:
 *   put:
 *     summary: Create or update education information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       description: Education information to create or update
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateEducationInfo'
 *     responses:
 *       200:
 *         description: Education information saved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Education information saved successfully"
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */

router.put(
  '/v1/saveEducationInfo',
  validate(ProfileSchema.updateEducationInfo),
  cacheParseCVMiddleware,
  ProfileController.updateEducationInfo,
);
/**
 * @swagger
 * /v1/deleteEducationInfo/{ssKey}:
 *   delete:
 *     summary: Delete education information by educationSSKey
 *     tags:
 *       - Profile
 *     parameters:
 *       - name: ssKey
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: The ssKey of the education record to delete
 *     responses:
 *       200:
 *         description: Education information deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Education information deleted successfully"
 *       400:
 *         description: Invalid ssKey supplied
 *       404:
 *         description: Education information not found
 *       500:
 *         description: Server error
 */
router.delete(
  '/v1/deleteEducationInfo/:ssKey',
  validate(ProfileSchema.deleteEducationInfo),
  cacheParseCVMiddleware,
  ProfileController.deleteEducationInfo,
);

// Job Experience Routes
/**
 * @swagger
 * /v1/fetchJobExperience:
 *   get:
 *     summary: Retrieve profile job experience
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Successfully retrieved job experience
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 jobExperience:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       company:
 *                         type: string
 *                         example: "Company Name"
 *                       role:
 *                         type: string
 *                         example: "Software Engineer"
 *                       startDate:
 *                         type: string
 *                         format: date
 *                         example: "2018-06-01"
 *                       endDate:
 *                         type: string
 *                         format: date
 *                         nullable: true
 *                         example: "2021-09-30"
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchJobExperience', cacheParseCVMiddleware, ProfileController.getJobExperience);
/**
 * @swagger
 * /v1/saveJobExperience:
 *   put:
 *     summary: Create or update job experience
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       description: Job experience information to create or update
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateJobExperience'
 *     responses:
 *       200:
 *         description: Job experience saved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Job experience saved successfully"
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Server error
 */
router.put(
  '/v1/saveJobExperience',
  validate(ProfileSchema.updateJobExperience),
  cacheParseCVMiddleware,
  ProfileController.updateJobExperience,
);
/**
 * @swagger
 * /v1/deleteJobExperience/{ssKey}:
 *   delete:
 *     summary: Delete job experience by experienceSSKey
 *     tags:
 *       - Profile
 *     parameters:
 *       - name: ssKey
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: The ssKey of the job experience to delete
 *     responses:
 *       200:
 *         description: Job experience deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Job experience deleted successfully"
 *       400:
 *         description: Invalid ssKey supplied
 *       404:
 *         description: Job experience not found
 *       500:
 *         description: Server error
 */
router.delete(
  '/v1/deleteJobExperience/:ssKey',
  validate(ProfileSchema.deleteJobExperience),
  cacheParseCVMiddleware,
  ProfileController.deleteJobExperience,
);

/**
 * @swagger
 * /v1/fetchJobPreference:
 *   get:
 *     summary: Retrieve job preference information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Successfully retrieved job preferences
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 jobPreference:
 *                   type: object
 *                   description: Job preference details
 *                   example:
 *                     location: "Dubai"
 *                     jobType: "Full-time"
 *                     expectedSalary: "AED 10000"
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchJobPreference', cacheParseCVMiddleware, ProfileController.getJobPreference);
/**
 * @swagger
 * /v1/saveJobPreference:
 *   put:
 *     summary: Create or update job preference
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       description: Job preference data to create or update
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateJobPreference'
 *     responses:
 *       200:
 *         description: Job preference saved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Job preference saved successfully"
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.put(
  '/v1/saveJobPreference',
  validate(ProfileSchema.updateJobPreference),
  cacheParseCVMiddleware,
  ProfileController.updateJobPreference,
);

// Language Routes
/**
 * @swagger
 * /v1/fetchLanguages:
 *   get:
 *     summary: Retrieve profile languages
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Successfully retrieved languages
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 languages:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example: ["English", "Arabic"]
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchLanguages', cacheParseCVMiddleware, ProfileController.getLanguages);
/**
 * @swagger
 * /v1/saveLanguage:
 *   put:
 *     summary: Create or update language information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       description: Language information to create or update
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateLanguage'
 *     responses:
 *       200:
 *         description: Language information saved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Language information saved successfully"
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.put(
  '/v1/saveLanguage',
  validate(ProfileSchema.updateLanguage),
  cacheParseCVMiddleware,
  ProfileController.updateLanguage,
);
/**
 * @swagger
 * /v1/deleteLanguage/{ssKey}:
 *   delete:
 *     summary: Delete language by ID
 *     tags:
 *       - Profile
 *     parameters:
 *       - name: ssKey
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: The ssKey of the language to delete
 *     responses:
 *       200:
 *         description: Language deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Language deleted successfully"
 *       400:
 *         description: Invalid ssKey supplied
 *       404:
 *         description: Language not found
 *       500:
 *         description: Server error
 */
router.delete(
  '/v1/deleteLanguage/:ssKey',
  validate(ProfileSchema.deleteLanguage),
  cacheParseCVMiddleware,
  ProfileController.deleteLanguage,
);

/**
 * @swagger
 * /v1/fetchPersonalInfo:
 *   get:
 *     summary: Retrieve personal information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Successfully retrieved personal information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 personalInfo:
 *                   type: object
 *                   description: Basic personal information of the user
 *                   example:
 *                     firstName: "John"
 *                     lastName: "Doe"
 *                     gender: "Male"
 *                     dateOfBirth: "1990-01-01"
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchPersonalInfo', cacheParseCVMiddleware, ProfileController.getPersonalInfo);
/**
 * @swagger
 * /v1/savePersonalInfo:
 *   put:
 *     summary: Save or update personal information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdatePersonalInfo'
 *     responses:
 *       200:
 *         description: Personal information saved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *       400:
 *         description: Invalid request payload
 *       500:
 *         description: Server error
 */
router.put(
  '/v1/savePersonalInfo',
  validate(ProfileSchema.updatePersonalInfo),
  cacheParseCVMiddleware,
  ProfileController.updatePersonalInfo,
);
/**
 * @swagger
 * /v1/fetchResidenceInfo:
 *   get:
 *     summary: Retrieve residence information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Successfully retrieved residence information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 residenceInfo:
 *                   type: object
 *                   description: Residence details such as city, country, etc.
 *                   example:
 *                     country: "UAE"
 *                     city: "Dubai"
 *                     visaStatus: "Resident"
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchResidenceInfo', cacheParseCVMiddleware, ProfileController.getResidenceInfo);
/**
 * @swagger
 * /v1/saveResidenceInfo:
 *   put:
 *     summary: Create or update residence information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       description: Residence information to create or update
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateResidenceInfo'
 *     responses:
 *       200:
 *         description: Residence information saved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Residence information saved successfully"
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Server error
 */
router.put(
  '/v1/saveResidenceInfo',
  validate(ProfileSchema.updateResidenceInfo),
  cacheParseCVMiddleware,
  ProfileController.updateResidenceInfo,
);

// Skills Routes
/**
 * @swagger
 * /v1/fetchSkills:
 *   get:
 *     summary: Retrieve profile skills
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Successfully retrieved skills
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 skills:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example: ["JavaScript", "TypeScript", "Node.js"]
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchSkills', cacheParseCVMiddleware, ProfileController.getSkills);
/**
 * @swagger
 * /v1/saveSkills:
 *   put:
 *     summary: Create or update skills information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       description: Skills data to create or update
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateSkills'
 *     responses:
 *       200:
 *         description: Skills information saved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Skills information saved successfully"
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */

router.put(
  '/v1/saveSkills',
  validate(ProfileSchema.updateSkills),
  cacheParseCVMiddleware,
  ProfileController.updateSkills,
);

/**
 * @swagger
 * /v1/fetchEligibility:
 *   get:
 *     summary: Retrieve eligibility information
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Successfully retrieved eligibility information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 eligibility:
 *                   type: object
 *                   description: Eligibility data
 *                   example:
 *                     isEligible: true
 *                     reason: "Meets all criteria"
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchEligibility', ProfileController.getEligibility);

/**
 * @swagger
 * /v1/saveFulltimeStudent:
 *   put:
 *     summary: Update full-time student status
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       description: Full-time student status data
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateFullTimeStudentStatus'
 *     responses:
 *       200:
 *         description: Full-time student status updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Full-time student status updated successfully"
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.put(
  '/v1/saveFulltimeStudent',
  validate(ProfileSchema.updateFullTimeStudentStatus),
  cacheParseCVMiddleware,
  ProfileController.updateFullTimeStudentStatus,
);

/**
 * @swagger
 * /v1/saveJobExperienceOverview:
 *   put:
 *     summary: Update job experience overview
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       description: Job experience overview data
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateJobExperienceOverview'
 *     responses:
 *       200:
 *         description: Job experience overview updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Job experience overview updated successfully"
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.put(
  '/v1/saveJobExperienceOverview',
  validate(ProfileSchema.updateJobExperienceOverview),
  ProfileController.updateJobExperienceOverview,
);

/**
 * @swagger
 * /v1/fetchParsedCVResult:
 *   get:
 *     summary: Retrieve parsed CV result
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Successfully retrieved parsed CV result
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 parsedCVResult:
 *                   type: object
 *                   description: Parsed CV result details
 *                   example:
 *                     name: "John Doe"
 *                     email: "john.doe@example.com"
 *                     skills:
 *                       - JavaScript
 *                       - Node.js
 *                       - MongoDB
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchParsedCVResult', ProfileController.getParsedCVResult);
/**
 * @swagger
 * /v1/saveParsedCVResult:
 *   put:
 *     summary: Save or update parsed CV result
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       description: Parsed CV result data to save or update
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             # Define the schema here if available or keep generic
 *             properties: {}
 *     responses:
 *       200:
 *         description: Parsed CV result saved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Parsed CV result saved successfully"
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.put('/v1/saveParsedCVResult', ProfileController.updateParsedCVResult);
/**
 * @swagger
 * /v1/discardParsedCVResult:
 *   delete:
 *     summary: Discard parsed CV result
 *     tags:
 *       - Profile
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Parsed CV result discarded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Parsed CV result discarded successfully"
 *       500:
 *         description: Server error
 */
router.delete('/v1/discardParsedCVResult', ProfileController.discardParsedCVResult);
export default router;
