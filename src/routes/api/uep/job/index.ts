import express from 'express';
import validate from '../../../../middlewares/validator';
import JobController from '../../../../controllers/uep/job';
import JobSchema from '../../../../middlewares/schemas/job';
import { validateHeadersMiddleware, uepTokenHeadersMiddleware } from 'middlewares/auth';

const router = express.Router();

/**
 * @swagger
 * /v1/fetchJobs:
 *   post:
 *     summary: Fetch jobs list
 *     tags:
 *       - Jobs
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/GetJobsRequest'
 *     responses:
 *       200:
 *         description: List of jobs fetched successfully
 *       400:
 *         description: Invalid request payload
 */
router.post(
  '/v1/fetchJobs',
  validateHeadersMiddleware,
  uepTokenHeadersMiddleware,
  validate(JobSchema.getJobsSchema),
  JobController.getJobs,
);
/**
 * @swagger
 * /v1/fetchDiscoverJobs:
 *   post:
 *     summary: Fetch personalized or discoverable jobs
 *     tags:
 *       - Jobs
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DiscoverJobsRequest'
 *     responses:
 *       200:
 *         description: List of discover jobs
 *       400:
 *         description: Invalid request data
 */
router.post('/v1/fetchDiscoverJobs', validate(JobSchema.discoverJobsSchema), JobController.discoverJobs);

/**
 * @swagger
 * /v1/fetchJobDetail/{jobId}:
 *   get:
 *     summary: Fetch job details by jobId
 *     tags:
 *       - Jobs
 *     security:
 *       - APIKeyHeader: []
 *       - AuthHeader: []
 *     parameters:
 *       - name: jobId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique job ID
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Job details fetched successfully
 *       404:
 *         description: Job not found
 */
router.get(
  '/v1/fetchJobDetail/:jobId',
  validateHeadersMiddleware,
  uepTokenHeadersMiddleware,
  validate(JobSchema.getJobDetailsSchema),
  JobController.getJobDetail,
);
/**
 * @swagger
 * /v1/fetchGeneralSearch:
 *   get:
 *     summary: Perform general job search using query params
 *     tags:
 *       - Jobs
 *     parameters:
 *       - in: query
 *         name: keyword
 *         schema:
 *           type: string
 *         description: Keyword to search
 *       - in: query
 *         name: location
 *         schema:
 *           type: string
 *         description: Location filter
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: pageSize
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Jobs matching search criteria
 */
router.get('/v1/fetchGeneralSearch', validate(JobSchema.generalSearchSchema), JobController.generalSearch);

export default router;
