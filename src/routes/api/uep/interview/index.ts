import express from 'express';
import validate from '../../../../middlewares/validator';
import InterviewController from '../../../../controllers/uep/interview';
import InterviewSchema from '../../../../middlewares/schemas/interview';

const router = express.Router();

/**
 * @swagger
 * /v1/fetchInterviews:
 *   post:
 *     summary: Fetch interviews for a user
 *     tags:
 *       - Interview
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Interviews fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   interviewId:
 *                     type: string
 *                   date:
 *                     type: string
 *                     format: date-time
 *                   status:
 *                     type: string
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/v1/fetchInterviews', validate(InterviewSchema.fetchInterviews), InterviewController.getInterviews);

export default router;
