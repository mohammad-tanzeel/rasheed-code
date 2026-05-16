import express from 'express';
import validate from '../../../../middlewares/validator';
import LookupController from '../../../../controllers/uep/lookup';
import LookupSchema from '../../../../middlewares/schemas/lookup';

const router = express.Router();

/**
 * @swagger
 * /v1/fetchLookups:
 *   post:
 *     summary: Fetch lookup data based on criteria
 *     tags:
 *       - Lookup
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               lookupType:
 *                 type: string
 *                 enum: [
 *                   "occupations",
 *                   "vacancy-type",
 *                   "entity-sector",
 *                   "marital-status",
 *                   "driving-license-types",
 *                   "disablity-type",
 *                   "national-service-status",
 *                   "military-grade",
 *                   "communication-channels",
 *                   "job-search-duration",
 *                   "languages",
 *                   "language-proficiency",
 *                   "skills",
 *                   "countries",
 *                   "emirates",
 *                   "cities",
 *                   "district",
 *                   "industries",
 *                   "job-category",
 *                   "education-level",
 *                   "career-level",
 *                   "certificates",
 *                   "certificate-types",
 *                   "institutes",
 *                   "specialization",
 *                   "field-of-study",
 *                   "education-degree",
 *                   "seniority-level",
 *                   "gender",
 *                   "grading-system",
 *                   "work-mode",
 *                   "work-shift",
 *                   "learn-new-skills",
 *                   "job-type",
 *                   "training-type",
 *                   "salary-range",
 *                   "offer-rejection-reason"
 *                 ]
 *                 description: Type of lookup to fetch
 *               parentId:
 *                 type: integer
 *                 description: Optional parent ID to filter lookup values
 *               search:
 *                 type: string
 *                 description: Optional search text to filter results
 *               lookupId:
 *                 type: string
 *                 description: Optional lookup ID to filter
 *               pageNumber:
 *                 type: integer
 *                 description: Page number for pagination
 *               pageSize:
 *                 type: integer
 *                 description: Number of results per page
 *               sortBy:
 *                 type: string
 *                 description: Sort order or field
 *             required:
 *               - lookupType
 *     responses:
 *       200:
 *         description: Lookup data fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   value:
 *                     type: string
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */

router.post('/v1/fetchLookups', validate(LookupSchema.getLookup), LookupController.getLookups);

/**
 * @swagger
 * /v1/fetchLookupsTypes:
 *   get:
 *     summary: Fetch available lookup types
 *     tags:
 *       - Lookup
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *     responses:
 *       200:
 *         description: Lookup types fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchLookupsTypes', LookupController.getLookupsTypes);

/**
 * @swagger
 * /v1/fetchEntities:
 *   post:
 *     summary: Fetch entities based on criteria
 *     tags:
 *       - Lookup
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: "At least one of 'entityType' or 'search' must be provided."
 *             properties:
 *               entityType:
 *                 type: integer
 *                 description: Optional entity type filter
 *               search:
 *                 type: string
 *                 nullable: true
 *                 description: Optional search text filter
 *             # Both optional, can't express OR in OpenAPI, so no required
 *     responses:
 *       200:
 *         description: Entities fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   name:
 *                     type: string
 *       400:
 *         description: Invalid input (if neither entityType nor search provided)
 *       500:
 *         description: Server error
 */
router.post('/v1/fetchEntities', validate(LookupSchema.getEntities), LookupController.getEntities);

export default router;
